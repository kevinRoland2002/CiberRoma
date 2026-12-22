import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { neon } from "@neondatabase/serverless";

/*
  Autenticación del panel /admin.

  - Login solo con Google (OAuth 2.0 authorization code flow).
  - El id_token se verifica en el servidor contra las llaves públicas de
    Google (firma, emisor, audiencia, vencimiento y nonce).
  - Solo entran los correos de ADMIN_EMAILS (lista blanca, separados por coma).
  - La sesión es una cookie httpOnly + secure + sameSite=lax, firmada con
    HMAC-SHA256 (AUTH_SECRET), con vencimiento de 8 horas. El logout borra
    la cookie y registra el id de sesión en admin_sesiones_revocadas para
    que esa sesión no pueda reutilizarse aunque alguien copie la cookie.
  - Sin configuración completa no hay acceso a datos ni acciones.
*/

export const COOKIE_SESION = "ciberroma_admin";
const COOKIE_ESTADO = "ciberroma_oauth_state";
const COOKIE_NONCE = "ciberroma_oauth_nonce";
const DURACION_SESION_S = 8 * 60 * 60; // 8 horas

export type Sesion = { email: string; jti: string; exp: number };

export function correosAutorizados(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((c) => c.trim().toLowerCase())
    .filter(Boolean);
}

export function authConfigurado(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_SECRET &&
      process.env.AUTH_SECRET &&
      correosAutorizados().length > 0,
  );
}

function secreto(): string {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET no configurado");
  return s;
}

function b64url(datos: Buffer | string): string {
  return Buffer.from(datos).toString("base64url");
}

function firmar(payload: string): string {
  return createHmac("sha256", secreto()).update(payload).digest("base64url");
}

export function crearTokenSesion(email: string): string {
  const sesion: Sesion = {
    email: email.toLowerCase(),
    jti: randomBytes(16).toString("base64url"),
    exp: Math.floor(Date.now() / 1000) + DURACION_SESION_S,
  };
  const payload = b64url(JSON.stringify(sesion));
  return `${payload}.${firmar(payload)}`;
}

export function verificarTokenSesion(token: string | undefined): Sesion | null {
  if (!token || !process.env.AUTH_SECRET) return null;
  const [payload, firma] = token.split(".");
  if (!payload || !firma) return null;
  const esperada = firmar(payload);
  const a = Buffer.from(firma);
  const b = Buffer.from(esperada);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const sesion = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as Sesion;
    if (!sesion.email || !sesion.jti || !sesion.exp) return null;
    if (sesion.exp < Math.floor(Date.now() / 1000)) return null;
    if (!correosAutorizados().includes(sesion.email.toLowerCase())) return null;
    return sesion;
  } catch {
    return null;
  }
}

async function sesionRevocada(jti: string): Promise<boolean> {
  const url = process.env.DATABASE_URL;
  if (!url) return false;
  try {
    const sql = neon(url);
    await sql.query(
      `CREATE TABLE IF NOT EXISTS admin_sesiones_revocadas (
         jti text PRIMARY KEY,
         revocado_en timestamptz NOT NULL DEFAULT now()
       )`,
    );
    const filas = await sql.query(
      "SELECT 1 FROM admin_sesiones_revocadas WHERE jti = $1",
      [jti],
    );
    return filas.length > 0;
  } catch {
    // Si no se puede comprobar la revocación, se niega el acceso.
    return true;
  }
}

/** Sesión válida y autorizada, o null. Úsala en cada página y mutación. */
export async function obtenerSesion(): Promise<Sesion | null> {
  if (!authConfigurado()) return null;
  const jar = await cookies();
  const sesion = verificarTokenSesion(jar.get(COOKIE_SESION)?.value);
  if (!sesion) return null;
  if (await sesionRevocada(sesion.jti)) return null;
  return sesion;
}

export async function cerrarSesion(): Promise<void> {
  const jar = await cookies();
  const sesion = verificarTokenSesion(jar.get(COOKIE_SESION)?.value);
  jar.delete(COOKIE_SESION);
  const url = process.env.DATABASE_URL;
  if (sesion && url) {
    try {
      const sql = neon(url);
      await sql.query(
        `CREATE TABLE IF NOT EXISTS admin_sesiones_revocadas (
           jti text PRIMARY KEY,
           revocado_en timestamptz NOT NULL DEFAULT now()
         )`,
      );
      await sql.query(
        "INSERT INTO admin_sesiones_revocadas (jti) VALUES ($1) ON CONFLICT DO NOTHING",
        [sesion.jti],
      );
    } catch {
      // La cookie ya se borró; la revocación es una capa extra.
    }
  }
}

export function opcionesCookieSesion() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: DURACION_SESION_S,
  };
}

/** URL de autorización de Google + cookies de state/nonce (anti-CSRF). */
export async function urlLoginGoogle(origen: string): Promise<string> {
  const state = randomBytes(24).toString("base64url");
  const nonce = randomBytes(24).toString("base64url");
  const jar = await cookies();
  const opciones = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/api/auth",
    maxAge: 10 * 60,
  };
  jar.set(COOKIE_ESTADO, state, opciones);
  jar.set(COOKIE_NONCE, nonce, opciones);

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID ?? "",
    redirect_uri: `${origen}/api/auth/callback/google`,
    response_type: "code",
    scope: "openid email",
    state,
    nonce,
    prompt: "select_account",
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}

const jwksGoogle = createRemoteJWKSet(
  new URL("https://www.googleapis.com/oauth2/v3/certs"),
);

/**
 * Canjea el código por tokens y verifica el id_token.
 * Devuelve el correo verificado o null si algo no cuadra.
 */
export async function correoDesdeCallback(
  codigo: string,
  stateRecibido: string | null,
  origen: string,
): Promise<string | null> {
  const jar = await cookies();
  const stateGuardado = jar.get(COOKIE_ESTADO)?.value;
  const nonceGuardado = jar.get(COOKIE_NONCE)?.value;
  jar.delete(COOKIE_ESTADO);
  jar.delete(COOKIE_NONCE);
  if (!stateGuardado || !stateRecibido || stateGuardado !== stateRecibido) {
    return null;
  }

  const respuesta = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code: codigo,
      client_id: process.env.GOOGLE_CLIENT_ID ?? "",
      client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      redirect_uri: `${origen}/api/auth/callback/google`,
      grant_type: "authorization_code",
    }),
  });
  if (!respuesta.ok) return null;
  const datos = (await respuesta.json()) as { id_token?: string };
  if (!datos.id_token) return null;

  try {
    const { payload } = await jwtVerify(datos.id_token, jwksGoogle, {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    if (nonceGuardado && payload.nonce !== nonceGuardado) return null;
    if (payload.email_verified !== true) return null;
    const email = typeof payload.email === "string" ? payload.email.toLowerCase() : null;
    if (!email) return null;
    if (!correosAutorizados().includes(email)) return null;
    return email;
  } catch {
    return null;
  }
}

/**
 * Protección CSRF para mutaciones: el Origin (si viene) debe ser el mismo
 * host. Se suma a sameSite=lax de la cookie y a la verificación que Next
 * ya hace en server actions.
 */
export async function origenValido(): Promise<boolean> {
  const h = await headers();
  const origin = h.get("origin");
  if (!origin) return true;
  const host = h.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/*
  Rate-limit básico en memoria para login/callback: máximo 20 intentos por
  IP cada 10 minutos. OJO: en Vercel cada instancia tiene su propia memoria,
  así que es una barrera suave contra abuso, no una garantía. La barrera
  real es Google (contraseña + 2FA de cada cuenta) y la lista blanca.
*/
const intentos = new Map<string, { n: number; desde: number }>();

export function limiteExcedido(clave: string): boolean {
  const ahora = Date.now();
  const ventana = 10 * 60 * 1000;
  const registro = intentos.get(clave);
  if (!registro || ahora - registro.desde > ventana) {
    intentos.set(clave, { n: 1, desde: ahora });
    return false;
  }
  registro.n += 1;
  return registro.n > 20;
}

export function ipDePeticion(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "desconocida"
  );
}

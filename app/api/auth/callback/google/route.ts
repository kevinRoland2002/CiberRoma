import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  COOKIE_SESION,
  authConfigurado,
  correoDesdeCallback,
  crearTokenSesion,
  ipDePeticion,
  limiteExcedido,
  opcionesCookieSesion,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const origen = url.origin;
  const fallo = () => NextResponse.redirect(new URL("/admin?error=acceso", origen));

  if (!authConfigurado() || limiteExcedido(`callback:${ipDePeticion(req)}`)) {
    return fallo();
  }
  const codigo = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  if (!codigo) return fallo();

  // Mensaje genérico en cualquier fallo: no se revela si el correo existe,
  // si no está autorizado o si el token era inválido.
  const correo = await correoDesdeCallback(codigo, state, origen);
  if (!correo) return fallo();

  const jar = await cookies();
  jar.set(COOKIE_SESION, crearTokenSesion(correo), opcionesCookieSesion());
  return NextResponse.redirect(new URL("/admin", origen));
}

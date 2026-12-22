import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { authConfigurado, obtenerSesion } from "@/lib/auth";
import { buscarProductosAdmin, getSqlAdmin, listaMarcasAdmin } from "@/lib/admin";
import { imagenUrl } from "@/lib/productos";
import { guardarProducto, subirFoto } from "./actions";

export const metadata: Metadata = {
  title: "Administración",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const AVISOS: Record<string, { texto: string; tipo: "ok" | "error" }> = {
  guardado: { texto: "Cambios guardados. Ya se reflejan en el catálogo.", tipo: "ok" },
  "foto-guardada": { texto: "Foto actualizada. Ya se refleja en el catálogo.", tipo: "ok" },
  precio: { texto: "Revisa los precios: deben ser números de 0 en adelante, o déjalos vacíos.", tipo: "error" },
  foto: { texto: "Selecciona una imagen para subir.", tipo: "error" },
  "foto-grande": { texto: "La imagen supera el máximo de 5 MB.", tipo: "error" },
  "foto-tipo": { texto: "Solo se aceptan imágenes JPG, PNG o WebP.", tipo: "error" },
  "sin-blob": { texto: "La subida de fotos aún no está configurada (falta Vercel Blob). Los demás cambios sí funcionan.", tipo: "error" },
  "sin-base": { texto: "La base de datos no está configurada en este entorno.", tipo: "error" },
  error: { texto: "No se pudo completar la operación. Inténtalo de nuevo.", tipo: "error" },
  acceso: { texto: "No se pudo iniciar sesión con esa cuenta. Verifica que sea una cuenta autorizada.", tipo: "error" },
  config: { texto: "El acceso de administración aún no está configurado en este entorno.", tipo: "error" },
};

function CampoOculto({ q, estado, pagina }: { q: string; estado: string; pagina: number }) {
  return (
    <>
      <input type="hidden" name="_q" value={q} />
      <input type="hidden" name="_estado" value={estado} />
      <input type="hidden" name="_pagina" value={pagina} />
    </>
  );
}

export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; estado?: string; pagina?: string; aviso?: string; error?: string }>;
}) {
  const params = await searchParams;
  const aviso = AVISOS[params.aviso ?? ""] ?? AVISOS[params.error ?? ""];

  // Sin configuración o sin sesión: solo login/aviso, cero datos.
  if (!authConfigurado()) {
    return (
      <section className="admin-shell">
        <div className="admin-login">
          <h1>Administración</h1>
          <p>
            El acceso de administración aún no está configurado en este
            entorno. Faltan las credenciales de Google y las variables de
            entorno del panel (ver ADMIN.md).
          </p>
          <Link href="/" className="admin-btn admin-btn-ghost">Volver al sitio</Link>
        </div>
      </section>
    );
  }

  const sesion = await obtenerSesion();
  if (!sesion) {
    return (
      <section className="admin-shell">
        <div className="admin-login">
          <h1>Administración</h1>
          <p>
            Acceso restringido al personal autorizado. Inicia sesión con tu
            cuenta de Google; solo las cuentas autorizadas pueden entrar.
          </p>
          {aviso && <p className={`admin-aviso admin-aviso-${aviso.tipo}`}>{aviso.texto}</p>}
          <a href="/api/auth/login" className="admin-btn admin-btn-primary">
            Iniciar sesión con Google
          </a>
          <Link href="/" className="admin-btn admin-btn-ghost">Volver al sitio</Link>
        </div>
      </section>
    );
  }

  const q = params.q?.trim() ?? "";
  const estado = ["activos", "ocultos"].includes(params.estado ?? "")
    ? (params.estado as string)
    : "todos";
  const paginaPedida = Math.max(1, Number(params.pagina) || 1);

  if (!getSqlAdmin()) {
    return (
      <section className="admin-shell">
        <div className="admin-login">
          <h1>Administración</h1>
          <p>Sesión iniciada como {sesion.email}, pero la base de datos no está configurada en este entorno.</p>
          <form action="/api/auth/logout" method="post">
            <button type="submit" className="admin-btn admin-btn-ghost">Cerrar sesión</button>
          </form>
        </div>
      </section>
    );
  }

  const [{ productos, total, pagina, totalPaginas }, marcas] = await Promise.all([
    buscarProductosAdmin({ q, estado, pagina: paginaPedida }),
    listaMarcasAdmin(),
  ]);
  const blobListo = Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      process.env.BLOB_STORE_ID ||
      process.env.BLOB_READ_WRITE_TOKEN_STORE_ID,
  );

  const enlacePagina = (p: number) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (estado !== "todos") sp.set("estado", estado);
    if (p > 1) sp.set("pagina", String(p));
    const s = sp.toString();
    return s ? `/admin?${s}` : "/admin";
  };

  return (
    <section className="admin-shell">
      <header className="admin-head">
        <div>
          <h1>Administración de productos</h1>
          <p className="admin-sub">
            {total.toLocaleString("es-MX")} producto{total === 1 ? "" : "s"} · Sesión: {sesion.email}
          </p>
        </div>
        <form action="/api/auth/logout" method="post">
          <button type="submit" className="admin-btn admin-btn-ghost">Cerrar sesión</button>
        </form>
      </header>

      {aviso && <p className={`admin-aviso admin-aviso-${aviso.tipo}`}>{aviso.texto}</p>}
      {!blobListo && (
        <p className="admin-aviso admin-aviso-error">
          La subida de fotos aún no está configurada (falta Vercel Blob).
          Puedes editar nombres, marcas, precios y visibilidad sin problema.
        </p>
      )}

      <form className="admin-buscar" method="get" action="/admin">
        <label>
          Buscar por nombre o código
          <input type="search" name="q" defaultValue={q} placeholder="Ej. cuaderno, código…" />
        </label>
        <label>
          Estado
          <select name="estado" defaultValue={estado}>
            <option value="todos">Todos</option>
            <option value="activos">Visibles</option>
            <option value="ocultos">Ocultos</option>
          </select>
        </label>
        <button type="submit" className="admin-btn admin-btn-primary">Buscar</button>
        {(q || estado !== "todos") && (
          <Link href="/admin" className="admin-btn admin-btn-ghost">Limpiar</Link>
        )}
      </form>

      <div className="admin-lista">
        {productos.length === 0 && (
          <p className="admin-vacio">No se encontraron productos con ese criterio.</p>
        )}
        {productos.map((p) => {
          const foto = imagenUrl(p.imagen_principal);
          return (
            <article key={p.id} className="admin-card">
              <div className="admin-card-foto">
                {foto ? (
                  <Image src={foto} alt="" width={96} height={96} />
                ) : (
                  <span className="admin-sin-foto">Sin foto</span>
                )}
              </div>
              <div className="admin-card-cuerpo">
                <div className="admin-card-titulo">
                  <h2>{p.nombre || "(sin nombre)"}</h2>
                  <span className={`admin-badge ${p.activo ? "admin-badge-on" : "admin-badge-off"}`}>
                    {p.activo ? "Visible" : "Oculto"}
                  </span>
                </div>
                <p className="admin-meta">
                  ID {p.id}
                  {p.codigo_producto ? ` · Código ${p.codigo_producto}` : ""}
                  {p.marca ? ` · ${p.marca}` : " · Sin marca"}
                  {` · Pieza ${p.precio_unidad ?? "—"} · Paquete ${p.precio_paquete ?? "—"} · Mayoreo ${p.precio_mayoreo ?? "—"}`}
                </p>

                <details className="admin-editar">
                  <summary>Editar producto</summary>
                  <form action={guardarProducto} className="admin-form">
                    <CampoOculto q={q} estado={estado} pagina={pagina} />
                    <input type="hidden" name="id" value={p.id} />
                    <label className="admin-campo-ancho">
                      Nombre
                      <input type="text" name="nombre" defaultValue={p.nombre ?? ""} maxLength={200} />
                    </label>
                    <label>
                      Marca
                      <select name="marca_id" defaultValue={p.marca_id ?? ""}>
                        <option value="">Sin marca</option>
                        {marcas.map((m) => (
                          <option key={m.id} value={m.id}>{m.nombre}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      O marca nueva
                      <input type="text" name="marca_nueva" placeholder="Escribe para crearla" maxLength={80} />
                    </label>
                    <label>
                      Precio por pieza ($)
                      <input type="number" name="precio_unidad" step="0.01" min="0" defaultValue={p.precio_unidad ?? ""} />
                    </label>
                    <label>
                      Precio por paquete ($)
                      <input type="number" name="precio_paquete" step="0.01" min="0" defaultValue={p.precio_paquete ?? ""} />
                    </label>
                    <label>
                      Precio mayoreo ($)
                      <input type="number" name="precio_mayoreo" step="0.01" min="0" defaultValue={p.precio_mayoreo ?? ""} />
                    </label>
                    <label className="admin-check">
                      <input type="checkbox" name="activo" defaultChecked={p.activo} />
                      Visible en el catálogo
                    </label>
                    <div className="admin-form-acciones">
                      <button type="submit" className="admin-btn admin-btn-primary">Guardar cambios</button>
                    </div>
                  </form>

                  <form action={subirFoto} className="admin-form admin-form-foto">
                    <CampoOculto q={q} estado={estado} pagina={pagina} />
                    <input type="hidden" name="id" value={p.id} />
                    <label className="admin-campo-ancho">
                      Foto nueva (JPG, PNG o WebP, máximo 5 MB)
                      <input type="file" name="foto" accept="image/jpeg,image/png,image/webp" disabled={!blobListo} />
                    </label>
                    <div className="admin-form-acciones">
                      <button type="submit" className="admin-btn admin-btn-ghost" disabled={!blobListo}>
                        Subir foto
                      </button>
                    </div>
                  </form>
                </details>
              </div>
            </article>
          );
        })}
      </div>

      {totalPaginas > 1 && (
        <nav className="admin-paginacion" aria-label="Paginación">
          {pagina > 1 && <Link href={enlacePagina(pagina - 1)} className="admin-btn admin-btn-ghost">← Anterior</Link>}
          <span>Página {pagina} de {totalPaginas}</span>
          {pagina < totalPaginas && <Link href={enlacePagina(pagina + 1)} className="admin-btn admin-btn-ghost">Siguiente →</Link>}
        </nav>
      )}
    </section>
  );
}

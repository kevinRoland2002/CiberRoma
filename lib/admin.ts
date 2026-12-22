import { neon } from "@neondatabase/serverless";

/*
  Consultas del panel /admin. Nunca se leen costos internos
  (producto_costos): el panel solo toca datos del catálogo público.
  Todas las consultas son parametrizadas.
*/

export type ProductoAdmin = {
  id: number;
  nombre: string | null;
  marca: string | null;
  marca_id: number | null;
  codigo_producto: string | null;
  codigo_holograma: string | null;
  precio_unidad: string | null;
  precio_paquete: string | null;
  precio_mayoreo: string | null;
  activo: boolean;
  imagen_principal: string | null;
};

export function getSqlAdmin() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return neon(url);
}

export async function asegurarTablasAdmin(): Promise<void> {
  const sql = getSqlAdmin();
  if (!sql) return;
  await sql.query(
    `CREATE TABLE IF NOT EXISTS admin_cambios (
       id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
       correo text NOT NULL,
       producto_id integer REFERENCES productos(id) ON DELETE SET NULL,
       campo text NOT NULL,
       valor_anterior text,
       valor_nuevo text,
       creado_en timestamptz NOT NULL DEFAULT now()
     )`,
  );
  await sql.query(
    `CREATE TABLE IF NOT EXISTS admin_sesiones_revocadas (
       jti text PRIMARY KEY,
       revocado_en timestamptz NOT NULL DEFAULT now()
     )`,
  );
}

export async function registrarCambio(
  correo: string,
  productoId: number,
  campo: string,
  anterior: string | null,
  nuevo: string | null,
): Promise<void> {
  const sql = getSqlAdmin();
  if (!sql) return;
  await asegurarTablasAdmin();
  await sql.query(
    `INSERT INTO admin_cambios (correo, producto_id, campo, valor_anterior, valor_nuevo)
     VALUES ($1, $2, $3, $4, $5)`,
    [correo, productoId, campo, anterior, nuevo],
  );
}

export type PaginaAdmin = {
  productos: ProductoAdmin[];
  total: number;
  pagina: number;
  totalPaginas: number;
};

export async function buscarProductosAdmin(opciones: {
  q?: string;
  estado?: string; // "activos" | "ocultos" | "todos"
  pagina?: number;
}): Promise<PaginaAdmin> {
  const sql = getSqlAdmin();
  if (!sql) return { productos: [], total: 0, pagina: 1, totalPaginas: 1 };
  const porPagina = 20;
  const paginaPedida = Math.max(1, opciones.pagina ?? 1);

  const condiciones: string[] = [];
  const params: unknown[] = [];
  const q = opciones.q?.trim();
  if (q) {
    params.push(`%${q}%`);
    condiciones.push(
      `(p.nombre ILIKE $${params.length} OR p.codigo_producto ILIKE $${params.length} OR p.codigo_holograma ILIKE $${params.length} OR p.id::text = $${params.length + 1})`,
    );
    params.push(q);
  }
  if (opciones.estado === "activos") condiciones.push("p.activo = true");
  if (opciones.estado === "ocultos") condiciones.push("p.activo = false");
  const where = condiciones.length ? `WHERE ${condiciones.join(" AND ")}` : "";

  const conteo = await sql.query(
    `SELECT count(*)::int AS total FROM productos p ${where}`,
    params,
  );
  const total = (conteo[0]?.total as number) ?? 0;
  const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
  const pagina = Math.min(paginaPedida, totalPaginas);
  const offset = (pagina - 1) * porPagina;

  const productos = (await sql.query(
    `SELECT p.id, p.nombre, m.nombre AS marca, p.marca_id,
            p.codigo_producto, p.codigo_holograma,
            p.precio_unidad, p.precio_paquete, p.precio_mayoreo,
            p.activo, img.ruta AS imagen_principal
     FROM productos p
     LEFT JOIN marcas m ON m.id = p.marca_id
     LEFT JOIN LATERAL (
       SELECT ruta FROM producto_imagenes i
       WHERE i.producto_id = p.id
       ORDER BY i.es_principal DESC, i.orden, i.id
       LIMIT 1
     ) img ON true
     ${where}
     ORDER BY p.nombre NULLS LAST, p.id
     LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
    [...params, porPagina, offset],
  )) as ProductoAdmin[];

  return { productos, total, pagina, totalPaginas };
}

export async function listaMarcasAdmin(): Promise<{ id: number; nombre: string }[]> {
  const sql = getSqlAdmin();
  if (!sql) return [];
  return (await sql.query(
    "SELECT id, nombre FROM marcas ORDER BY nombre",
  )) as { id: number; nombre: string }[];
}

export function slugify(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

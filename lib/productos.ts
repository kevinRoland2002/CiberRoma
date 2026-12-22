import { neon } from "@neondatabase/serverless";

export type Producto = {
  id: number;
  nombre: string;
  slug: string;
  marca: string | null;
  codigo_producto: string | null;
  codigo_holograma: string | null;
  precio_mayoreo: string | null;
  precio_paquete: string | null;
  precio_unidad: string | null;
  imagen_principal: string | null;
};

export type Marca = { marca: string; total: number };

const COLUMNAS =
  "id, nombre, slug, marca, codigo_producto, codigo_holograma, precio_mayoreo, precio_paquete, precio_unidad, imagen_principal";

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return neon(url);
}

/**
 * URL pública de una imagen: si ya es una URL absoluta (Vercel Blob, subida
 * desde el panel) se devuelve tal cual; si es una ruta del repo de GitHub
 * se sirve vía CDN de jsDelivr.
 */
export function imagenUrl(ruta: string | null): string | null {
  if (!ruta) return null;
  if (ruta.startsWith("https://")) return ruta;
  const codificada = ruta.split("/").map(encodeURIComponent).join("/");
  return `https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/${codificada}`;
}

export function formatoMXN(valor: string | null): string | null {
  if (valor == null) return null;
  const n = Number(valor);
  if (!Number.isFinite(n)) return null;
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(n);
}

export async function productosDestacados(limite = 8): Promise<Producto[]> {
  const sql = getSql();
  if (!sql) return [];
  try {
    const filas = await sql.query(
      `SELECT ${COLUMNAS} FROM catalogo_publico
       WHERE imagen_principal IS NOT NULL AND precio_unidad IS NOT NULL
       ORDER BY random()
       LIMIT $1`,
      [limite],
    );
    return filas as Producto[];
  } catch {
    return [];
  }
}

export async function listaMarcas(): Promise<Marca[]> {
  const sql = getSql();
  if (!sql) return [];
  try {
    const filas = await sql.query(
      `SELECT marca, count(*)::int AS total FROM catalogo_publico
       WHERE marca IS NOT NULL AND marca <> ''
       GROUP BY marca ORDER BY marca`,
    );
    return filas as Marca[];
  } catch {
    return [];
  }
}

export type PaginaCatalogo = {
  productos: Producto[];
  total: number;
  pagina: number;
  totalPaginas: number;
  disponible: boolean;
};

export async function buscarCatalogo(opciones: {
  q?: string;
  marca?: string;
  pagina?: number;
  porPagina?: number;
}): Promise<PaginaCatalogo> {
  const porPagina = opciones.porPagina ?? 24;
  const paginaPedida = Math.max(1, opciones.pagina ?? 1);
  const vacio: PaginaCatalogo = {
    productos: [],
    total: 0,
    pagina: 1,
    totalPaginas: 1,
    disponible: false,
  };

  const sql = getSql();
  if (!sql) return vacio;

  const condiciones: string[] = [];
  const params: unknown[] = [];

  const q = opciones.q?.trim();
  if (q) {
    params.push(`%${q}%`);
    condiciones.push(`nombre ILIKE $${params.length}`);
  }
  const marca = opciones.marca?.trim();
  if (marca) {
    params.push(marca);
    condiciones.push(`marca = $${params.length}`);
  }
  const where = condiciones.length ? `WHERE ${condiciones.join(" AND ")}` : "";

  try {
    const conteo = await sql.query(
      `SELECT count(*)::int AS total FROM catalogo_publico ${where}`,
      params,
    );
    const total = (conteo[0]?.total as number) ?? 0;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const pagina = Math.min(paginaPedida, totalPaginas);
    const offset = (pagina - 1) * porPagina;

    const productos = (await sql.query(
      `SELECT ${COLUMNAS} FROM catalogo_publico ${where}
       ORDER BY (imagen_principal IS NULL), nombre
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, porPagina, offset],
    )) as Producto[];

    return { productos, total, pagina, totalPaginas, disponible: true };
  } catch {
    return vacio;
  }
}

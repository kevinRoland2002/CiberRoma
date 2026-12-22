import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { buscarCatalogo, listaMarcas } from "@/lib/productos";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Catálogo de Papelería y Ciber Roma: busca por nombre, filtra por marca y consulta precios por pieza, paquete y mayoreo.",
};

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string; marca?: string; pagina?: string }>;

function hrefPagina(base: { q?: string; marca?: string }, pagina: number) {
  const params = new URLSearchParams();
  if (base.q) params.set("q", base.q);
  if (base.marca) params.set("marca", base.marca);
  if (pagina > 1) params.set("pagina", String(pagina));
  const qs = params.toString();
  return qs ? `/catalogo?${qs}` : "/catalogo";
}

/** Ventana de páginas: 1 … 4 5 [6] 7 8 … 128 */
function ventanaPaginas(actual: number, total: number): (number | "…")[] {
  const paginas = new Set<number>([1, total]);
  for (let p = actual - 2; p <= actual + 2; p++) {
    if (p >= 1 && p <= total) paginas.add(p);
  }
  const ordenadas = [...paginas].sort((a, b) => a - b);
  const salida: (number | "…")[] = [];
  let anterior = 0;
  for (const p of ordenadas) {
    if (anterior && p - anterior > 1) salida.push("…");
    salida.push(p);
    anterior = p;
  }
  return salida;
}

export default async function Catalogo({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { q = "", marca = "", pagina: paginaParam } = await searchParams;
  const paginaPedida = Number.parseInt(paginaParam ?? "1", 10) || 1;

  const [marcas, resultado] = await Promise.all([
    listaMarcas(),
    buscarCatalogo({ q, marca, pagina: paginaPedida, porPagina: 24 }),
  ]);
  const { productos, total, pagina, totalPaginas, disponible } = resultado;
  const filtrando = Boolean(q.trim() || marca.trim());

  return (
    <>
      <section className="page-hero page-hero-amarillo">
        <div className="page-hero-inner">
          <p className="page-kicker">Catálogo</p>
          <h1 className="page-title">
            Busca, compara <span className="text-rojo">y ahorra</span>
          </h1>
          <p className="page-sub">
            Precios por pieza, paquete y mayoreo en pesos mexicanos.
            {disponible && total > 0 && (
              <>
                {" "}
                <strong>{total.toLocaleString("es-MX")} productos</strong>
                {filtrando ? " con tu búsqueda." : " para explorar."}
              </>
            )}
          </p>
        </div>
        <Image
          src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png"
          alt=""
          width={190}
          height={190}
          className="page-hero-icon"
          priority
        />
      </section>

      <section className="section catalog-section">
        <form className="catalog-tools" action="/catalogo" method="get" role="search">
          <label className="tool-field tool-search">
            <span>Buscar producto</span>
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Ej. cuaderno, pluma, mochila…"
              autoComplete="off"
            />
          </label>
          <label className="tool-field">
            <span>Marca</span>
            <select name="marca" defaultValue={marca}>
              <option value="">Todas las marcas</option>
              {marcas.map((m) => (
                <option key={m.marca} value={m.marca}>
                  {m.marca} ({m.total})
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn btn-rojo tool-submit">
            Buscar
          </button>
          {filtrando && (
            <Link href="/catalogo" className="btn btn-blanco tool-clear">
              Limpiar
            </Link>
          )}
        </form>

        {!disponible ? (
          <div className="empty-state">
            <Image src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png" alt="" width={120} height={120} />
            <h2>El catálogo está tomando un respiro</h2>
            <p>
              No pudimos cargar los productos en este momento. Inténtalo de
              nuevo en unos minutos.
            </p>
          </div>
        ) : productos.length === 0 ? (
          <div className="empty-state">
            <Image src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png" alt="" width={120} height={120} />
            <h2>Sin resultados por aquí</h2>
            <p>
              No encontramos productos
              {q.trim() && (
                <>
                  {" "}
                  para <strong>“{q.trim()}”</strong>
                </>
              )}
              {marca.trim() && (
                <>
                  {" "}
                  de la marca <strong>{marca.trim()}</strong>
                </>
              )}
              . Prueba con otra palabra o revisa todo el catálogo.
            </p>
            <Link href="/catalogo" className="btn btn-azul">
              Ver todo el catálogo
            </Link>
          </div>
        ) : (
          <>
            <p className="catalog-count">
              Mostrando {productos.length} de {total.toLocaleString("es-MX")}{" "}
              productos · Página {pagina} de {totalPaginas}
            </p>
            <div className="product-grid">
              {productos.map((p) => (
                <ProductCard key={p.id} producto={p} />
              ))}
            </div>

            {totalPaginas > 1 && (
              <nav className="pagination" aria-label="Páginas del catálogo">
                {pagina > 1 ? (
                  <Link
                    href={hrefPagina({ q, marca }, pagina - 1)}
                    className="page-btn page-btn-nav"
                  >
                    ← Anterior
                  </Link>
                ) : (
                  <span className="page-btn page-btn-nav page-btn-disabled">
                    ← Anterior
                  </span>
                )}
                {ventanaPaginas(pagina, totalPaginas).map((p, i) =>
                  p === "…" ? (
                    <span key={`e-${i}`} className="page-ellipsis" aria-hidden="true">
                      …
                    </span>
                  ) : (
                    <Link
                      key={p}
                      href={hrefPagina({ q, marca }, p)}
                      className={`page-btn${p === pagina ? " page-btn-activa" : ""}`}
                      aria-current={p === pagina ? "page" : undefined}
                    >
                      {p}
                    </Link>
                  ),
                )}
                {pagina < totalPaginas ? (
                  <Link
                    href={hrefPagina({ q, marca }, pagina + 1)}
                    className="page-btn page-btn-nav"
                  >
                    Siguiente →
                  </Link>
                ) : (
                  <span className="page-btn page-btn-nav page-btn-disabled">
                    Siguiente →
                  </span>
                )}
              </nav>
            )}
          </>
        )}
      </section>
    </>
  );
}

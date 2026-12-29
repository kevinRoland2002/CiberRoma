import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { buscarCatalogo, listaMarcas } from "@/lib/productos";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Catálogo de Papelería y Ciber Roma: artículos escolares y de oficina con precios por pieza, paquete y mayoreo.",
};

export const dynamic = "force-dynamic";

function urlCatalogo(q: string, marca: string, pagina: number) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (marca) params.set("marca", marca);
  if (pagina > 1) params.set("pagina", String(pagina));
  const s = params.toString();
  return s ? `/catalogo?${s}` : "/catalogo";
}

export default async function Catalogo({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; marca?: string; pagina?: string }>;
}) {
  const params = await searchParams;
  const q = (params.q ?? "").trim();
  const marca = (params.marca ?? "").trim();
  const paginaPedida = Math.max(1, Number(params.pagina) || 1);

  const [resultado, marcas] = await Promise.all([
    buscarCatalogo({ q, marca, pagina: paginaPedida, porPagina: 24 }),
    listaMarcas(),
  ]);
  const { productos, total, pagina, totalPaginas, disponible } = resultado;
  const marcasFrecuentes = [...marcas].sort((a, b) => b.total - a.total).slice(0, 8);
  const filtrando = Boolean(q || marca);

  return (
    <>
      <section className="page-intro">
        <p className="kicker">Catálogo</p>
        <h1>Artículos escolares y de oficina</h1>
        <p className="intro-sub">
          {disponible
            ? filtrando
              ? `${total.toLocaleString("es-MX")} producto${total === 1 ? "" : "s"} para tu búsqueda, con precios por pieza, paquete y mayoreo.`
              : `${total.toLocaleString("es-MX")} productos con precios por pieza, paquete y mayoreo. Busca por nombre o filtra por marca.`
            : "El catálogo no está disponible en este momento."}
        </p>
      </section>

      <div className="section catalog-flow">
        <form className="catalog-form" action="/catalogo" method="get" role="search">
          <label className="field field-search">
            <span>Buscar producto</span>
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Ej. cuaderno, pluma, mochila…"
              autoComplete="off"
            />
          </label>
          <label className="field">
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
          <button type="submit" className="btn btn-primary catalog-submit">
            <Search size={19} aria-hidden="true" />
            Buscar
          </button>
          {filtrando && (
            <Link href="/catalogo" className="btn btn-outline catalog-clear">
              <X size={19} aria-hidden="true" />
              Quitar filtros
            </Link>
          )}
        </form>

        {marcasFrecuentes.length > 0 && (
          <div className="chip-row" aria-label="Marcas frecuentes">
            {marcasFrecuentes.map((m) => (
              <Link
                key={m.marca}
                href={urlCatalogo(q, m.marca === marca ? "" : m.marca, 1)}
                className={`chip${m.marca === marca ? " chip-activo" : ""}`}
                aria-current={m.marca === marca ? "true" : undefined}
              >
                {m.marca}
              </Link>
            ))}
          </div>
        )}

        {!disponible ? (
          <p className="empty-note">
            No pudimos cargar el catálogo. Llámanos a la papelería al{" "}
            <a href="tel:+529624587084">+52 962 458 7084</a> y te atendemos.
          </p>
        ) : productos.length === 0 ? (
          <p className="empty-note">
            No encontramos productos con esa búsqueda. Prueba con otra palabra
            o{" "}
            <Link href="/catalogo">revisa el catálogo completo</Link>. También
            puedes preguntar en la papelería al{" "}
            <a href="tel:+529624587084">+52 962 458 7084</a>.
          </p>
        ) : (
          <>
            <div className="product-grid">
              {productos.map((p) => (
                <ProductCard key={p.id} producto={p} />
              ))}
            </div>
            {totalPaginas > 1 && (
              <nav className="pagination" aria-label="Páginas del catálogo">
                {pagina > 1 ? (
                  <Link
                    href={urlCatalogo(q, marca, pagina - 1)}
                    className="btn btn-outline"
                    rel="prev"
                  >
                    <ChevronLeft size={19} aria-hidden="true" />
                    Anterior
                  </Link>
                ) : (
                  <span className="btn btn-outline btn-disabled" aria-disabled="true">
                    <ChevronLeft size={19} aria-hidden="true" />
                    Anterior
                  </span>
                )}
                <span className="pagination-info">
                  Página {pagina} de {totalPaginas}
                </span>
                {pagina < totalPaginas ? (
                  <Link
                    href={urlCatalogo(q, marca, pagina + 1)}
                    className="btn btn-outline"
                    rel="next"
                  >
                    Siguiente
                    <ChevronRight size={19} aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="btn btn-outline btn-disabled" aria-disabled="true">
                    Siguiente
                    <ChevronRight size={19} aria-hidden="true" />
                  </span>
                )}
              </nav>
            )}
          </>
        )}
      </div>
    </>
  );
}

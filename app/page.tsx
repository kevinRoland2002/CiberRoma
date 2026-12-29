import Image from "next/image";
import Link from "next/link";
import {
  Backpack,
  ClipboardList,
  FileBadge,
  MessageCircle,
  NotebookPen,
  Palette,
  PenLine,
  Phone,
  Printer,
  ScanLine,
  Search,
  Shapes,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Riel, TramitesAccordion } from "@/components/HomeWidgets";
import { productosDestacados } from "@/lib/productos";

// Dinámica: las 8 recomendaciones salen al azar en cada visita/refresco.
export const dynamic = "force-dynamic";

const ICONO =
  "https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png";

const SUGERENCIAS = ["cuaderno", "pluma", "mochila", "colores", "papel", "lápiz"];

const CATEGORIAS = [
  { etiqueta: "Cuadernos", q: "cuaderno", Icono: NotebookPen, clase: "cat-azul" },
  { etiqueta: "Plumas y lápices", q: "pluma", Icono: PenLine, clase: "cat-rojo" },
  { etiqueta: "Mochilas", q: "mochila", Icono: Backpack, clase: "cat-amarillo" },
  { etiqueta: "Colores", q: "colores", Icono: Palette, clase: "cat-azul" },
  { etiqueta: "Geometría", q: "regla", Icono: Shapes, clase: "cat-rojo" },
  { etiqueta: "Papel", q: "papel", Icono: ClipboardList, clase: "cat-amarillo" },
];

const SERVICIOS_RAPIDOS = [
  { etiqueta: "Copias carta", precio: "$0.30 c/u", Icono: Printer },
  { etiqueta: "Impresión B/N", precio: "desde $0.30", Icono: Printer },
  { etiqueta: "Escáner", precio: "$5 / hoja", Icono: ScanLine },
  { etiqueta: "Actas", precio: "$100", Icono: FileBadge },
];

export default async function Inicio() {
  const destacados = await productosDestacados(8);

  return (
    <div className="pagina">
      {/* Buscador protagonista: la primera pantalla es buscar, no un hero */}
      <section className="buscador-hero">
        <div className="buscador-copy">
          <p className="kicker">
            <Image src={ICONO} alt="" width={28} height={28} />
            Papelería y Ciber “ROMA” · Versión 2
          </p>
          <h1>
            ¿Qué necesitas <span className="text-rojo">hoy</span>?
          </h1>
          <p className="buscador-sub">
            Busca entre <strong>3,058 productos</strong> con precio por pieza,
            paquete y mayoreo, arma tu cotización y envíala por WhatsApp.
          </p>
          <form className="buscador-grande" action="/catalogo" method="get" role="search">
            <label className="sr-only" htmlFor="buscador-inicio">
              Buscar producto en el catálogo
            </label>
            <Search size={24} aria-hidden />
            <input
              id="buscador-inicio"
              type="search"
              name="q"
              placeholder="Busca cuadernos, plumas, mochilas…"
              autoComplete="off"
            />
            <button type="submit" className="btn btn-rojo">
              Buscar
            </button>
          </form>
          <div className="sugerencias" aria-label="Búsquedas frecuentes">
            <span>Frecuentes:</span>
            {SUGERENCIAS.map((s) => (
              <Link key={s} href={`/catalogo?q=${encodeURIComponent(s)}`} className="chip">
                {s}
              </Link>
            ))}
          </div>
        </div>
        <div className="buscador-media" aria-hidden="true">
          <Image
            src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/hero.png"
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 92vw, 480px"
            className="hero-img"
          />
          <span className="buscador-sello">
            <Image
              src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/logo.png"
              alt=""
              width={110}
              height={110}
            />
          </span>
        </div>
      </section>

      {/* Cinta de confianza con datos reales */}
      <section className="confianza" aria-label="Datos de la tienda">
        <div>
          <strong>3,058</strong>
          <span>productos en catálogo</span>
        </div>
        <div>
          <strong>Mayoreo</strong>
          <span>precio por pieza, paquete y mayoreo</span>
        </div>
        <a href="https://wa.me/5219623500334" target="_blank" rel="noreferrer">
          <strong>
            <MessageCircle size={18} aria-hidden /> Ciber
          </strong>
          <span>+52 1 962 350 0334</span>
        </a>
        <a href="tel:+529624587084">
          <strong>
            <Phone size={18} aria-hidden /> Papelería
          </strong>
          <span>+52 962 458 7084</span>
        </a>
      </section>

      {/* Categorías como acceso directo a búsquedas reales */}
      <section className="seccion" aria-labelledby="categorias-titulo">
        <div className="seccion-head">
          <h2 id="categorias-titulo">Explora por categoría</h2>
          <Link href="/catalogo" className="seccion-link">
            Ver todo el catálogo →
          </Link>
        </div>
        <div className="categorias">
          {CATEGORIAS.map(({ etiqueta, q, Icono, clase }) => (
            <Link
              key={etiqueta}
              href={`/catalogo?q=${encodeURIComponent(q)}`}
              className={`categoria ${clase}`}
            >
              <Icono size={30} aria-hidden />
              <span>{etiqueta}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recomendaciones en riel horizontal */}
      {destacados.length > 0 && (
        <section className="seccion" aria-labelledby="recomendados-titulo">
          <div className="seccion-head">
            <div>
              <h2 id="recomendados-titulo">Del catálogo, para ti</h2>
              <p className="seccion-sub">
                Cambian en cada visita. Agrégalos a tu cotización o míralos de
                cerca.
              </p>
            </div>
          </div>
          <Riel>
            {destacados.map((p) => (
              <ProductCard key={p.id} producto={p} vista="rail" />
            ))}
          </Riel>
        </section>
      )}

      {/* Servicios rápidos + trámites frecuentes, lado a lado */}
      <section className="seccion dos-columnas">
        <div className="widget">
          <h2>Servicios rápidos</h2>
          <p className="seccion-sub">Precios de la lista oficial, sin sorpresas.</p>
          <ul className="servicios-rapidos">
            {SERVICIOS_RAPIDOS.map(({ etiqueta, precio, Icono }) => (
              <li key={etiqueta}>
                <span>
                  <Icono size={20} aria-hidden /> {etiqueta}
                </span>
                <strong>{precio}</strong>
              </li>
            ))}
          </ul>
          <Link href="/servicios" className="btn btn-azul">
            Ver todos los servicios y precios
          </Link>
        </div>

        <div className="widget">
          <h2>Trámites frecuentes</h2>
          <p className="seccion-sub">Toca uno para ver precio y qué necesitas traer.</p>
          <TramitesAccordion />
        </div>
      </section>

      <section className="cta-cotizacion">
        <Image src={ICONO} alt="" width={84} height={84} />
        <div>
          <h2>Arma tu lista y cotiza por WhatsApp</h2>
          <p>
            Agrega productos desde el catálogo, revisa tu lista y envíala a la
            papelería al +52 962 458 7084 para confirmar disponibilidad y
            mayoreo.
          </p>
        </div>
        <Link href="/catalogo" className="btn btn-amarillo">
          Empezar mi lista
        </Link>
      </section>
    </div>
  );
}

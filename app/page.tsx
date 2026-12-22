import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { productosDestacados } from "@/lib/productos";

// Dinámica: las 8 recomendaciones salen al azar en cada visita/refresco.
export const dynamic = "force-dynamic";

const CINTA = [
  "Cuadernos",
  "Plumas y lápices",
  "Copias e impresiones",
  "Internet",
  "Mochilas",
  "Colores",
  "Papelería",
  "Escaneos",
  "Útiles escolares",
  "Oficina",
];

export default async function Inicio() {
  const destacados = await productosDestacados(8);

  return (
    <>
      <section className="hero">
        <div className="hero-blob hero-blob-a" aria-hidden="true" />
        <div className="hero-blob hero-blob-b" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">
              <Image src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png" alt="" width={30} height={30} />
              Papelería y Ciber “ROMA”
            </p>
            <h1 className="hero-title">
              Todo para la escuela,
              <span className="hero-title-azul"> la oficina</span> y tus
              <span className="hero-title-rojo"> trámites</span>.
            </h1>
            <p className="hero-sub">
              Miles de productos de papelería con precio por pieza, paquete y
              mayoreo, más los servicios de ciber que necesitas para imprimir,
              escanear y hacer tus trámites.
            </p>
            <div className="hero-actions">
              <Link href="/catalogo" className="btn btn-rojo">
                Ver el catálogo
              </Link>
              <Link href="/servicios" className="btn btn-blanco">
                Nuestros servicios
              </Link>
            </div>
            <ul className="hero-chips">
              <li>+3,000 productos</li>
              <li>Precio de mayoreo</li>
              <li>Servicios de ciber</li>
            </ul>
          </div>

          <div className="hero-media">
            <div className="hero-frame">
              <Image
                src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/hero.png"
                alt="Artículos de papelería sobre fondo amarillo: cuadernos azules, lápices, tijeras, clips e impresora"
                fill
                priority
                sizes="(max-width: 900px) 92vw, 560px"
                className="hero-img"
              />
            </div>
            <span className="sticker sticker-logo">
              <Image
                src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/logo.png"
                alt="Logo de Papelería y Ciber Roma"
                width={150}
                height={150}
              />
            </span>
            <span className="sticker sticker-texto">¡Pasa a vernos!</span>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copia) => (
            <span key={copia} className="marquee-group">
              {CINTA.map((palabra) => (
                <span key={`${copia}-${palabra}`} className="marquee-item">
                  {palabra} <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">
            Dos mundos, <span className="text-rojo">un solo lugar</span>
          </h2>
          <p className="section-sub">
            Compra tus útiles y resuelve tus pendientes digitales sin dar
            vueltas.
          </p>
        </div>

        <div className="worlds">
          <article className="world-card world-azul">
            <span className="world-emoji" aria-hidden="true">✏️</span>
            <h3>Papelería completa</h3>
            <p>
              Cuadernos, plumas, colores, mochilas, material de oficina y todo
              lo de la lista escolar. Revisa precios por pieza, paquete y
              mayoreo antes de venir.
            </p>
            <Link href="/catalogo" className="world-link">
              Explorar productos →
            </Link>
          </article>

          <article className="world-card world-amarillo">
            <span className="world-emoji" aria-hidden="true">🖨️</span>
            <h3>Ciber y servicios</h3>
            <p>
              Copias, impresiones, escaneos, internet y ayuda con tus trámites
              y documentos. Estamos preparando la lista de precios para que la
              consultes aquí mismo.
            </p>
            <Link href="/servicios" className="world-link">
              Ver servicios →
            </Link>
          </article>
        </div>
      </section>

      {destacados.length > 0 && (
        <section className="section section-destacados">
          <div className="section-head section-head-row">
            <div>
              <h2 className="section-title">
                Del catálogo, <span className="text-azul">para ti</span>
              </h2>
              <p className="section-sub">
                Una probadita de lo que encuentras en tienda.
              </p>
            </div>
            <Link href="/catalogo" className="btn btn-azul">
              Ver todo el catálogo
            </Link>
          </div>
          <div className="product-grid">
            {destacados.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        </section>
      )}

      <section className="cta-band">
        <Image src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png" alt="" width={110} height={110} className="cta-icon" />
        <div>
          <h2>¿Buscas algo en específico?</h2>
          <p>
            Usa el buscador del catálogo por nombre o filtra por marca y
            encuentra tu producto en segundos.
          </p>
        </div>
        <Link href="/catalogo" className="btn btn-amarillo">
          Buscar en el catálogo
        </Link>
      </section>
    </>
  );
}

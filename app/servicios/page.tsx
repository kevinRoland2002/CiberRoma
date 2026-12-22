import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Copias, impresiones, escaneos, internet y más servicios de ciber en Papelería y Ciber Roma. Lista de precios en preparación.",
};

/*
  Estructura lista para llenar: cuando Kevin pase los precios,
  cada servicio puede llevar su lista en `precios` y se renderiza sola.
*/
type Servicio = {
  emoji: string;
  nombre: string;
  descripcion: string;
  color: "azul" | "amarillo" | "rojo" | "blanco";
  precios?: { concepto: string; precio: string }[];
};

const SERVICIOS: Servicio[] = [
  {
    emoji: "🖨️",
    nombre: "Copias e impresiones",
    descripcion:
      "Blanco y negro o a color, para tus tareas, trabajos y documentos.",
    color: "azul",
  },
  {
    emoji: "🌐",
    nombre: "Internet y cómputo",
    descripcion:
      "Computadoras con internet para estudiar, trabajar e imprimir lo que necesites.",
    color: "amarillo",
  },
  {
    emoji: "📄",
    nombre: "Escaneos y trámites",
    descripcion:
      "Digitaliza tus documentos y recibe ayuda con trámites en línea.",
    color: "rojo",
  },
  {
    emoji: "🎨",
    nombre: "Diseño e impresión especial",
    descripcion:
      "Invitaciones, lonas, etiquetas y trabajos especiales para tu evento o negocio.",
    color: "blanco",
  },
  {
    emoji: "📚",
    nombre: "Engargolados y enmicados",
    descripcion:
      "Deja tus trabajos y documentos presentables y protegidos.",
    color: "amarillo",
  },
  {
    emoji: "✏️",
    nombre: "Papelería y útiles",
    descripcion:
      "Todo lo de la lista escolar y de oficina, con precio por pieza, paquete y mayoreo en el catálogo.",
    color: "azul",
  },
];

export default function Servicios() {
  return (
    <>
      <section className="page-hero page-hero-azul">
        <div className="page-hero-inner">
          <p className="page-kicker">Servicios</p>
          <h1 className="page-title">
            Tu ciber de confianza, <span className="text-amarillo">sin vueltas</span>
          </h1>
          <p className="page-sub">
            Copias, impresiones, internet, escaneos y más. Estamos preparando
            la lista de precios para publicarla aquí muy pronto.
          </p>
          <span className="badge-pronto">Lista de precios en preparación</span>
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

      <section className="section">
        <div className="services-grid">
          {SERVICIOS.map((s) => (
            <article key={s.nombre} className={`service-card service-${s.color}`}>
              <span className="service-emoji" aria-hidden="true">
                {s.emoji}
              </span>
              <h2>{s.nombre}</h2>
              <p>{s.descripcion}</p>
              {s.precios && s.precios.length > 0 ? (
                <ul className="service-prices">
                  {s.precios.map((p) => (
                    <li key={p.concepto}>
                      <span>{p.concepto}</span>
                      <strong>{p.precio}</strong>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="service-soon">Precio próximamente</span>
              )}
            </article>
          ))}
        </div>

        <div className="services-note">
          <Image src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/logo.png" alt="Logo de Papelería y Ciber Roma" width={120} height={120} />
          <div>
            <h2>Mientras tanto…</h2>
            <p>
              Explora el catálogo de papelería con precios actualizados por
              pieza, paquete y mayoreo. La lista de precios de servicios
              llegará a esta misma página.
            </p>
          </div>
          <Link href="/catalogo" className="btn btn-rojo">
            Ir al catálogo
          </Link>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import {
  Backpack,
  BookCopy,
  ChevronRight,
  FileCheck2,
  Layers,
  MessageCircle,
  MonitorSmartphone,
  NotebookTabs,
  Phone,
  Printer,
  ScanLine,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { productosDestacados } from "@/lib/productos";

export const dynamic = "force-dynamic";

const NECESIDADES = [
  {
    href: "/servicios#copias",
    icon: Printer,
    titulo: "Necesito imprimir o sacar copias",
    detalle: "Copias desde $0.30 · impresión B/N y a color",
  },
  {
    href: "/servicios#tramites",
    icon: FileCheck2,
    titulo: "Necesito un trámite o documento",
    detalle: "Actas, RFC, NSS, citas SAT y FONACOT",
  },
  {
    href: "/catalogo",
    icon: Backpack,
    titulo: "Busco útiles o artículos de oficina",
    detalle: "Catálogo con 3,058 productos y precios",
  },
  {
    href: "/servicios#engargolados",
    icon: NotebookTabs,
    titulo: "Quiero engargolar un trabajo",
    detalle: "Arillos de 8 a 50 mm, carta y oficio",
  },
  {
    href: "/servicios#escaner-pc",
    icon: ScanLine,
    titulo: "Necesito escanear o usar una PC",
    detalle: "Escáner $5 por hoja · PC $5 la media hora",
  },
  {
    href: "/servicios#papeles",
    icon: Layers,
    titulo: "Busco un papel especial",
    detalle: "Opalina, fotográfico, adhesivo, acetato…",
  },
];

const SERVICIOS_PRINCIPALES = [
  { nombre: "Copias tamaño carta", precio: "$0.30 c/u", href: "/servicios#copias" },
  { nombre: "Impresión blanco y negro", precio: "desde $0.30 c/u", href: "/servicios#impresion-bn" },
  { nombre: "Impresión a color", precio: "desde $6.00", href: "/servicios#color" },
  { nombre: "Planos 60 × 90 cm", precio: "desde $50.00", href: "/servicios#gran-formato" },
  { nombre: "Escáner", precio: "$5.00 por hoja", href: "/servicios#escaner-pc" },
  { nombre: "Uso de PC", precio: "$5.00 la media hora", href: "/servicios#escaner-pc" },
  { nombre: "Engargolados", precio: "desde $20.00", href: "/servicios#engargolados" },
  { nombre: "Actas y trámites", precio: "desde $25", href: "/servicios#tramites" },
];

export default async function Inicio() {
  const recomendaciones = await productosDestacados(8);
  return (
    <>
      <section className="intro">
        <div className="intro-text">
          <p className="kicker">Papelería y ciber</p>
          <h1>Todo para la escuela, la oficina y tus trámites</h1>
          <p className="intro-sub">
            Artículos escolares y de oficina, copias, impresiones,
            engargolados y ayuda con tus documentos. Aquí ves los precios
            completos y el catálogo real de la tienda.
          </p>
          <div className="phone-row">
            <a
              className="btn btn-whatsapp"
              href="https://wa.me/5219623500334"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={19} aria-hidden="true" />
              WhatsApp del ciber
            </a>
            <a className="btn btn-outline" href="tel:+529624587084">
              <Phone size={19} aria-hidden="true" />
              Llamar a la papelería
            </a>
          </div>
        </div>
        <Image
          src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/hero.png"
          alt="Papelería y Ciber Roma"
          width={520}
          height={520}
          className="intro-hero"
          priority
        />
      </section>

      <section className="section" aria-labelledby="necesitas">
        <h2 id="necesitas" className="section-title">
          ¿Qué necesitas?
        </h2>
        <div className="need-grid">
          {NECESIDADES.map((n) => (
            <Link key={n.href + n.titulo} href={n.href} className="need-card">
              <span className="need-icon">
                <n.icon size={26} aria-hidden="true" />
              </span>
              <span className="need-text">
                <strong>{n.titulo}</strong>
                <small>{n.detalle}</small>
              </span>
              <ChevronRight className="need-arrow" size={22} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="servicios-principales">
        <div className="section-head">
          <h2 id="servicios-principales" className="section-title">
            Servicios y precios
          </h2>
          <Link href="/servicios" className="section-link">
            Lista completa
          </Link>
        </div>
        <ul className="price-list">
          {SERVICIOS_PRINCIPALES.map((s) => (
            <li key={s.nombre}>
              <Link href={s.href}>
                <span>{s.nombre}</span>
                <strong>{s.precio}</strong>
              </Link>
            </li>
          ))}
        </ul>
        <p className="section-note">
          <BookCopy size={17} aria-hidden="true" /> En Servicios está la lista
          entera: copias, color, ampliación, planos, papeles, engargolados y
          cada trámite con lo que necesitas traer.
        </p>
      </section>

      <section className="section" aria-labelledby="recomendaciones">
        <div className="section-head">
          <h2 id="recomendaciones" className="section-title">
            Recomendaciones
          </h2>
          <Link href="/catalogo" className="section-link">
            Ver catálogo
          </Link>
        </div>
        {recomendaciones.length > 0 ? (
          <div className="product-grid">
            {recomendaciones.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        ) : (
          <p className="empty-note">
            El catálogo no está disponible en este momento. Llámanos a la
            papelería al +52 962 458 7084 y te atendemos.
          </p>
        )}
        <div className="cta-band">
          <MonitorSmartphone size={26} aria-hidden="true" />
          <p>
            <strong>¿Buscas algo en especial?</strong> Revisa el catálogo
            completo con precios por pieza, paquete y mayoreo.
          </p>
          <Link href="/catalogo" className="btn btn-primary">
            Ir al catálogo
          </Link>
        </div>
      </section>
    </>
  );
}

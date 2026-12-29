"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  Home,
  LayoutGrid,
  MessageCircle,
  Phone,
  Printer,
} from "lucide-react";
import type { ReactNode } from "react";
import { useCotizacion } from "@/lib/cotizacion";
import QuoteDrawer from "@/components/QuoteDrawer";

const ICONO =
  "https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png";

const NAV = [
  { href: "/", etiqueta: "Inicio", Icono: Home },
  { href: "/catalogo", etiqueta: "Catálogo", Icono: LayoutGrid },
  { href: "/servicios", etiqueta: "Servicios", Icono: Printer },
];

export default function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { totalPiezas, abrirLista } = useCotizacion();
  const esAdmin = pathname.startsWith("/admin");

  if (esAdmin) {
    return <main className="admin-main">{children}</main>;
  }

  const activa = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="shell">
      {/* Barra lateral (escritorio) */}
      <aside className="sidebar">
        <Link href="/" className="sidebar-brand" aria-label="Papelería y Ciber Roma, inicio">
          <Image src={ICONO} alt="" width={72} height={72} priority />
          <span>
            Papelería y Ciber
            <strong>“ROMA”</strong>
          </span>
          <span className="v2-badge">Versión 2</span>
        </Link>

        <nav className="sidebar-nav" aria-label="Secciones del sitio">
          {NAV.map(({ href, etiqueta, Icono }) => (
            <Link
              key={href}
              href={href}
              className={`sidebar-link${activa(href) ? " activa" : ""}`}
              aria-current={activa(href) ? "page" : undefined}
            >
              <Icono size={22} aria-hidden />
              {etiqueta}
            </Link>
          ))}
          <button type="button" className="sidebar-link" onClick={abrirLista}>
            <ClipboardList size={22} aria-hidden />
            Mi cotización
            {totalPiezas > 0 && <span className="badge">{totalPiezas}</span>}
          </button>
        </nav>

        <div className="sidebar-contacto">
          <p>¿Necesitas algo?</p>
          <a href="https://wa.me/5219623500334" target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden /> Ciber · +52 1 962 350 0334
          </a>
          <a href="tel:+529624587084">
            <Phone size={18} aria-hidden /> Papelería · +52 962 458 7084
          </a>
        </div>
      </aside>

      {/* Barra superior compacta (teléfono) */}
      <header className="topbar">
        <Link href="/" className="topbar-brand" aria-label="Papelería y Ciber Roma, inicio">
          <Image src={ICONO} alt="" width={40} height={40} priority />
          <span>
            Papelería y Ciber <strong>“ROMA”</strong>
          </span>
          <span className="v2-badge">V2</span>
        </Link>
        <button
          type="button"
          className="topbar-quote"
          onClick={abrirLista}
          aria-label={`Abrir mi cotización, ${totalPiezas} productos`}
        >
          <ClipboardList size={22} aria-hidden />
          {totalPiezas > 0 && <span className="badge">{totalPiezas}</span>}
        </button>
      </header>

      <div className="shell-content">
        <main>{children}</main>
        <footer className="site-footer">
          <Image src={ICONO} alt="" width={48} height={48} />
          <p>
            Papelería y Ciber <strong>“ROMA”</strong> · Todo para la escuela, la
            oficina y tus trámites.
          </p>
          <p>
            Ciber: <a href="tel:+5219623500334">+52 1 962 350 0334</a> ·
            Papelería: <a href="tel:+529624587084">+52 962 458 7084</a>
          </p>
          <p className="footer-note">
            Precios en pesos mexicanos (MXN). La disponibilidad puede variar en
            tienda.
          </p>
        </footer>
      </div>

      {/* Barra inferior tipo app (teléfono) */}
      <nav className="bottomnav" aria-label="Secciones del sitio">
        {NAV.map(({ href, etiqueta, Icono }) => (
          <Link
            key={href}
            href={href}
            className={`bottomnav-item${activa(href) ? " activa" : ""}`}
            aria-current={activa(href) ? "page" : undefined}
          >
            <Icono size={24} aria-hidden />
            <span>{etiqueta}</span>
          </Link>
        ))}
        <button type="button" className="bottomnav-item" onClick={abrirLista}>
          <span className="bottomnav-icono">
            <ClipboardList size={24} aria-hidden />
            {totalPiezas > 0 && <span className="badge">{totalPiezas}</span>}
          </span>
          <span>Cotización</span>
        </button>
      </nav>

      <QuoteDrawer />
    </div>
  );
}

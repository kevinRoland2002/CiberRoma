"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";

const TABS = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/catalogo", label: "Catálogo" },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="header-row">
        <Link href="/" className="brand" aria-label="Papelería y Ciber Roma, inicio">
          <Image
            src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png"
            alt=""
            width={44}
            height={44}
            priority
          />
          <span className="brand-text">
            <strong>Papelería y Ciber “ROMA”</strong>
            <small>Versión 2 · en prueba</small>
          </span>
        </Link>
        <a
          className="header-call"
          href="tel:+529624587084"
          aria-label="Llamar a la papelería al +52 962 458 7084"
        >
          <Phone size={20} aria-hidden="true" />
          <span>Llamar</span>
        </a>
      </div>
      <nav className="tabs" aria-label="Secciones principales">
        {TABS.map((t) => {
          const activa =
            t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`tab${activa ? " tab-activa" : ""}`}
              aria-current={activa ? "page" : undefined}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

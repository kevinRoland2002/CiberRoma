"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/servicios", etiqueta: "Servicios" },
  { href: "/catalogo", etiqueta: "Catálogo" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Papelería y Ciber Roma, inicio">
          <span className="brand-icon">
            <Image src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png" alt="" width={64} height={64} priority />
          </span>
          <span className="brand-text">
            Papelería y Ciber
            <strong>“ROMA”</strong>
          </span>
          <span className="v2-badge">Versión 2</span>
        </Link>

        <nav className="tabs" aria-label="Secciones del sitio">
          {TABS.map((tab) => {
            const activa =
              tab.href === "/"
                ? pathname === "/"
                : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`tab${activa ? " tab-activa" : ""}`}
                aria-current={activa ? "page" : undefined}
              >
                {tab.etiqueta}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

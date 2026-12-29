import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Image
        src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/logo.png"
        alt="Logo de Papelería y Ciber Roma"
        width={92}
        height={92}
      />
      <p className="footer-name">Papelería y Ciber “ROMA”</p>
      <p className="footer-note">
        Artículos escolares y de oficina, copias, impresiones, engargolados
        y trámites.
      </p>
      <div className="phone-row">
        <a
          className="btn btn-whatsapp"
          href="https://wa.me/5219623500334"
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={19} aria-hidden="true" />
          Ciber · +52 1 962 350 0334
        </a>
        <a className="btn btn-outline" href="tel:+529624587084">
          <Phone size={19} aria-hidden="true" />
          Papelería · +52 962 458 7084
        </a>
      </div>
      <nav className="footer-nav" aria-label="Secciones">
        <Link href="/">Inicio</Link>
        <Link href="/servicios">Servicios y precios</Link>
        <Link href="/catalogo">Catálogo</Link>
      </nav>
    </footer>
  );
}

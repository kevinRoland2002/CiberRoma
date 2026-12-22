import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Image src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png" alt="" width={72} height={72} />
          <div>
            <p className="footer-name">
              Papelería y Ciber <strong>“ROMA”</strong>
            </p>
            <p className="footer-tag">
              Todo para la escuela, la oficina y tu conexión, en un solo lugar.
            </p>
          </div>
        </div>
        <nav className="footer-nav" aria-label="Enlaces del pie de página">
          <Link href="/">Inicio</Link>
          <Link href="/servicios">Servicios</Link>
          <Link href="/catalogo">Catálogo</Link>
        </nav>
      </div>
      <p className="footer-note">
        Precios del catálogo en pesos mexicanos (MXN). La disponibilidad puede
        variar en tienda.
      </p>
    </footer>
  );
}

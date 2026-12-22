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
              Todo para la escuela, la oficina y tus trámites, en un solo lugar.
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
        Ciber: <a href="tel:+5219623500334">+52 1 962 350 0334</a> ·
        Papelería: <a href="tel:+529624587084">+52 962 458 7084</a>. Precios
        en pesos mexicanos (MXN). La disponibilidad puede variar en tienda.
      </p>
    </footer>
  );
}

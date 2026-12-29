import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Calculadora, ServiciosTabs } from "@/components/ServiciosWidgets";

export const metadata: Metadata = {
  title: "Servicios y precios",
  description:
    "Lista de precios de Cyber Papelería Roma: copias, impresiones blanco y negro y a color, gran formato, escáner, uso de PC, engargolados, trámites y tipos de papel.",
};

const ICONO =
  "https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png";

export default function Servicios() {
  return (
    <div className="pagina">
      <header className="pagina-head">
        <div>
          <p className="kicker">Servicios</p>
          <h1>
            Tu ciber de confianza, <span className="text-azul">sin vueltas</span>
          </h1>
          <p className="seccion-sub">
            Copias desde $0.30, impresiones, escaneos, engargolados y trámites.
            Explora por categoría y calcula tu impresión al momento.
          </p>
          <div className="contact-chips">
            <a
              className="contact-chip"
              href="https://wa.me/5219623500334"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} aria-hidden /> Ciber · +52 1 962 350 0334
            </a>
            <a className="contact-chip" href="tel:+529624587084">
              <Phone size={18} aria-hidden /> Papelería · +52 962 458 7084
            </a>
          </div>
        </div>
        <Image src={ICONO} alt="" width={92} height={92} priority />
      </header>

      <Calculadora />

      <ServiciosTabs />

      <section className="cta-cotizacion">
        <Image
          src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/logo.png"
          alt="Logo de Papelería y Ciber Roma"
          width={92}
          height={92}
        />
        <div>
          <h2>¿No encontraste lo que buscas?</h2>
          <p>
            Entonces revisa nuestro catálogo completo, con precios por pieza,
            paquete y mayoreo. Y si prefieres preguntar directo, llámanos a la
            papelería al +52 962 458 7084.
          </p>
        </div>
        <Link href="/catalogo" className="btn btn-rojo">
          Ir al catálogo
        </Link>
      </section>
    </div>
  );
}

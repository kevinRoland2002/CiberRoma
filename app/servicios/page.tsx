import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { ENGARGOLADOS, SERVICIOS } from "@/lib/servicios";

export const metadata: Metadata = {
  title: "Servicios y precios",
  description:
    "Lista completa de precios de Papelería y Ciber Roma: copias, impresiones blanco y negro y a color, ampliación, gran formato, escáner, uso de PC, engargolados, trámites y tipos de papel.",
};

const INDICE = [
  ...SERVICIOS.map((s) => ({ id: s.id, nombre: s.nombre })),
  { id: "engargolados", nombre: "Engargolados" },
];

export default function Servicios() {
  return (
    <>
      <section className="page-intro">
        <p className="kicker">Servicios</p>
        <h1>Lista completa de precios</h1>
        <p className="intro-sub">
          Copias desde $0.30, impresiones, escaneos, engargolados y trámites.
          Todo está en esta página, sin sorpresas: baja o usa el índice.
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
      </section>

      <nav className="index-bar" aria-label="Índice de servicios">
        {INDICE.map((i) => (
          <a key={i.id} href={`#${i.id}`}>
            {i.nombre}
          </a>
        ))}
      </nav>

      <div className="section services-flow">
        {SERVICIOS.map((s) => (
          <section key={s.id} id={s.id} className="service-block" aria-labelledby={`${s.id}-titulo`}>
            <h2 id={`${s.id}-titulo`} className="service-title">
              <span aria-hidden="true">{s.emoji}</span> {s.nombre}
            </h2>
            {s.descripcion && <p className="service-desc">{s.descripcion}</p>}
            <ul className="price-list">
              {s.precios.map((p) => (
                <li key={p.concepto}>
                  <span className="price-concept">
                    {p.concepto}
                    {p.nota && <small>{p.nota}</small>}
                  </span>
                  <strong className="price-value">{p.precio}</strong>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section id="engargolados" className="service-block" aria-labelledby="engargolados-titulo">
          <h2 id="engargolados-titulo" className="service-title">
            <span aria-hidden="true">📚</span> Engargolados
          </h2>
          <p className="service-desc">
            Precio según el tamaño del arillo y la capacidad de hojas de tu
            trabajo.
          </p>
          <div className="table-wrap">
            <table className="price-table">
              <thead>
                <tr>
                  <th scope="col">Arillo</th>
                  <th scope="col">Capacidad</th>
                  <th scope="col">Carta</th>
                  <th scope="col">Oficio</th>
                </tr>
              </thead>
              <tbody>
                {ENGARGOLADOS.map((e) => (
                  <tr key={e.arillo}>
                    <td>{e.arillo}</td>
                    <td>{e.capacidad}</td>
                    <td>{e.carta}</td>
                    <td>{e.oficio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="cta-band cta-band-light">
          <Image
            src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/logo.png"
            alt="Logo de Papelería y Ciber Roma"
            width={84}
            height={84}
          />
          <p>
            <strong>¿No encontraste lo que buscas?</strong> Entonces revisa
            nuestro catálogo completo, con precios por pieza, paquete y
            mayoreo. Y si prefieres preguntar directo, llámanos a la papelería
            al +52 962 458 7084.
          </p>
          <Link href="/catalogo" className="btn btn-primary">
            Ir al catálogo
          </Link>
        </div>
      </div>
    </>
  );
}

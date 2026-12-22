import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Servicios y precios",
  description:
    "Lista de precios de Cyber Papelería Roma: copias, impresiones blanco y negro y a color, gran formato, escáner, uso de PC, engargolados, trámites y tipos de papel.",
};

type Precio = { concepto: string; precio: string; nota?: string };
type Servicio = {
  emoji: string;
  nombre: string;
  descripcion?: string;
  color: "azul" | "amarillo" | "rojo" | "blanco";
  ancho?: "normal" | "doble" | "completo";
  precios: Precio[];
};

const SERVICIOS: Servicio[] = [
  {
    emoji: "📄",
    nombre: "Copias",
    color: "azul",
    precios: [
      { concepto: "Tamaño carta", precio: "$0.30 c/u" },
      { concepto: "INE", precio: "$1.00 c/u" },
      { concepto: "Tamaño oficio", precio: "$0.50 c/u", nota: "No aplica mayoreo" },
      { concepto: "Doble carta (por lado)", precio: "$3.00" },
    ],
  },
  {
    emoji: "🖨️",
    nombre: "Impresión en blanco y negro",
    descripcion: "Desde tu WhatsApp, USB o Bluetooth, o usando una de nuestras máquinas.",
    color: "amarillo",
    precios: [
      { concepto: "1 a 10 hojas (carta u oficio)", precio: "$1.00 c/u" },
      { concepto: "11 a 300 hojas (tamaño carta)", precio: "$0.50 c/u" },
      { concepto: "301 hojas en adelante (tamaño carta)", precio: "$0.30 c/u" },
      { concepto: "11 hojas en adelante (tamaño oficio)", precio: "$0.50 c/u", nota: "No aplica mayoreo" },
      { concepto: "Doble carta (por lado)", precio: "$4.00" },
    ],
  },
  {
    emoji: "🔍",
    nombre: "Ampliación y reducción",
    color: "rojo",
    precios: [
      { concepto: "Tamaño carta y oficio", precio: "$1.00" },
      { concepto: "INE", precio: "$2.00" },
      { concepto: "Doble carta (por lado)", precio: "$4.00" },
    ],
  },
  {
    emoji: "🎨",
    nombre: "Impresión y copias a color",
    color: "blanco",
    precios: [
      { concepto: "Inyección de tinta · carta (por lado)", precio: "$6.00" },
      { concepto: "Inyección de tinta · oficio (por lado)", precio: "$7.00" },
      { concepto: "Láser · carta (por lado)", precio: "$10.00" },
      { concepto: "Láser · oficio (por lado)", precio: "$12.00" },
      { concepto: "Láser · doble carta (por lado)", precio: "$25.00" },
    ],
  },
  {
    emoji: "📐",
    nombre: "Gran formato / planos",
    descripcion: "60 × 90 cm.",
    color: "azul",
    precios: [
      { concepto: "Blanco y negro", precio: "$50.00" },
      { concepto: "A color", precio: "$70.00" },
    ],
  },
  {
    emoji: "💻",
    nombre: "Escáner y uso de PC",
    color: "amarillo",
    precios: [
      { concepto: "Escáner (por hoja)", precio: "$5.00" },
      { concepto: "Uso de PC (cada media hora)", precio: "$5.00" },
    ],
  },
  {
    emoji: "🧾",
    nombre: "Trámites y documentos",
    descripcion: "Te ayudamos con tus trámites en línea. Revisa qué necesitas traer en cada caso.",
    color: "rojo",
    ancho: "doble",
    precios: [
      { concepto: "Acta de nacimiento, defunción o matrimonio", precio: "$100" },
      { concepto: "RFC con idCIF", precio: "$120", nota: "5–10 min · Requiere RFC o idCIF" },
      { concepto: "RFC verificable", precio: "$120", nota: "30 min a 1 h · Requiere RFC o CURP" },
      { concepto: "RFC original", precio: "$160", nota: "1–4 h · Requiere RFC o CURP" },
      { concepto: "RFC express original", precio: "$180", nota: "30 min a 1 h · Requiere RFC o CURP" },
      { concepto: "Recibo de luz", precio: "$25", nota: "Requiere número y nombre del servicio, tal como viene en el recibo" },
      { concepto: "NSS (Número de Seguro Social)", precio: "$30", nota: "Requiere CURP" },
      { concepto: "Constancia de Seguro Social", precio: "$30", nota: "Requiere CURP y NSS" },
      { concepto: "Semanas cotizadas", precio: "$50", nota: "Requiere CURP y NSS" },
      { concepto: "Constancia de vigencia de derechos", precio: "$40", nota: "Requiere CURP y NSS" },
      { concepto: "Cita SAT", precio: "$30", nota: "Requiere CURP, teléfono y correo" },
      { concepto: "Cita FONACOT", precio: "$30", nota: "Requiere número de cliente o folio de pre-registro y datos personales (fecha de nacimiento, correo, teléfono)" },
      { concepto: "Pre-registro en FONACOT", precio: "Pregunta en tienda", nota: "Requiere CURP, NSS, RFC, nombre y datos personales como dirección" },
    ],
  },
  {
    emoji: "🗂️",
    nombre: "Tipos de papel",
    descripcion: "Precio del papel solo; la impresión se cobra aparte.",
    color: "blanco",
    precios: [
      { concepto: "Adhesivo", precio: "$5" },
      { concepto: "Adhesivo fotográfico", precio: "$20" },
      { concepto: "Fotográfico", precio: "$20" },
      { concepto: "Opalina delgada", precio: "$2" },
      { concepto: "Opalina gruesa", precio: "$3" },
      { concepto: "Opalina gruesa mate", precio: "$3" },
      { concepto: "Albanene", precio: "$3" },
      { concepto: "Acetato carta", precio: "$5" },
      { concepto: "Acetato oficio", precio: "$6" },
    ],
  },
];

const ENGARGOLADOS: { arillo: string; capacidad: string; carta: string; oficio: string }[] = [
  { arillo: "8 mm", capacidad: "33 hojas", carta: "$20.00", oficio: "$30.00" },
  { arillo: "10 mm", capacidad: "74 hojas", carta: "$20.00", oficio: "$32.00" },
  { arillo: "13 mm", capacidad: "110 hojas", carta: "$23.00", oficio: "$40.00" },
  { arillo: "15 mm", capacidad: "140 hojas", carta: "$24.00", oficio: "$42.00" },
  { arillo: "18 mm", capacidad: "160 hojas", carta: "$25.00", oficio: "$44.00" },
  { arillo: "21 mm", capacidad: "190 hojas", carta: "$28.00", oficio: "$50.00" },
  { arillo: "25 mm", capacidad: "220 hojas", carta: "$30.00", oficio: "$52.00" },
  { arillo: "30 mm", capacidad: "250 hojas", carta: "$32.00", oficio: "$54.00" },
  { arillo: "38 mm", capacidad: "340 hojas", carta: "$36.00", oficio: "$56.00" },
  { arillo: "45 mm", capacidad: "500 hojas", carta: "$45.00", oficio: "$58.00" },
  { arillo: "50 mm", capacidad: "600 hojas", carta: "$50.00", oficio: "$60.00" },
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
            Copias desde $0.30, impresiones, escaneos, engargolados y trámites.
            Aquí está la lista de precios completa, sin sorpresas.
          </p>
          <div className="contact-chips">
            <a className="contact-chip" href="https://wa.me/5219623500334" target="_blank" rel="noreferrer">
              💬 Ciber · +52 1 962 350 0334
            </a>
            <a className="contact-chip" href="tel:+529624587084">
              ☎️ Papelería · +52 962 458 7084
            </a>
          </div>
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
            <article
              key={s.nombre}
              className={`service-card service-${s.color}${s.ancho === "doble" ? " service-doble" : ""}`}
            >
              <span className="service-emoji" aria-hidden="true">
                {s.emoji}
              </span>
              <h2>{s.nombre}</h2>
              {s.descripcion && <p>{s.descripcion}</p>}
              <ul className="service-prices">
                {s.precios.map((p) => (
                  <li key={p.concepto}>
                    <span>
                      {p.concepto}
                      {p.nota && <small className="price-note">{p.nota}</small>}
                    </span>
                    <strong>{p.precio}</strong>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <article className="service-card service-amarillo service-completo">
            <span className="service-emoji" aria-hidden="true">
              📚
            </span>
            <h2>Engargolados</h2>
            <p>Precio según el tamaño del arillo y la capacidad de hojas de tu trabajo.</p>
            <div className="table-wrap">
              <table className="price-table">
                <thead>
                  <tr>
                    <th scope="col">Arillo</th>
                    <th scope="col">Capacidad máxima</th>
                    <th scope="col">Tamaño carta</th>
                    <th scope="col">Tamaño oficio</th>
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
          </article>
        </div>

        <div className="services-note">
          <Image src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/logo.png" alt="Logo de Papelería y Ciber Roma" width={120} height={120} />
          <div>
            <h2>¿Necesitas algo más?</h2>
            <p>
              Mándanos tu archivo por WhatsApp al +52 1 962 350 0334 y lo
              tenemos listo para recoger. Y si buscas útiles o material de
              oficina, el catálogo tiene precios por pieza, paquete y mayoreo.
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

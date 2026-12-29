"use client";

import { useMemo, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import {
  Calculator,
  Copy,
  FileBadge,
  Layers,
  Palette,
  Printer,
} from "lucide-react";
import { ENGARGOLADOS, SERVICIOS, type Servicio } from "@/lib/servicios";

function ListaPrecios({ servicio }: { servicio: Servicio }) {
  return (
    <article className="servicio-bloque">
      <h3>{servicio.nombre}</h3>
      {servicio.descripcion && <p className="servicio-desc">{servicio.descripcion}</p>}
      <ul className="service-prices">
        {servicio.precios.map((p) => (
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
  );
}

const porNombre = (nombre: string) => SERVICIOS.find((s) => s.nombre === nombre)!;

export function ServiciosTabs() {
  return (
    <Tabs.Root defaultValue="copias" className="tabs-widget">
      <Tabs.List className="tabs-lista" aria-label="Categorías de servicios">
        <Tabs.Trigger value="copias" className="tabs-trigger">
          <Copy size={18} aria-hidden /> Copias e impresión
        </Tabs.Trigger>
        <Tabs.Trigger value="color" className="tabs-trigger">
          <Palette size={18} aria-hidden /> Color y gran formato
        </Tabs.Trigger>
        <Tabs.Trigger value="tramites" className="tabs-trigger">
          <FileBadge size={18} aria-hidden /> Trámites
        </Tabs.Trigger>
        <Tabs.Trigger value="papel" className="tabs-trigger">
          <Layers size={18} aria-hidden /> Papel y engargolados
        </Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="copias" className="tabs-panel">
        <div className="servicios-columnas">
          <ListaPrecios servicio={porNombre("Copias")} />
          <ListaPrecios servicio={porNombre("Impresión en blanco y negro")} />
          <ListaPrecios servicio={porNombre("Ampliación y reducción")} />
          <ListaPrecios servicio={porNombre("Escáner y uso de PC")} />
        </div>
      </Tabs.Content>

      <Tabs.Content value="color" className="tabs-panel">
        <div className="servicios-columnas">
          <ListaPrecios servicio={porNombre("Impresión y copias a color")} />
          <ListaPrecios servicio={porNombre("Gran formato / planos")} />
        </div>
      </Tabs.Content>

      <Tabs.Content value="tramites" className="tabs-panel">
        <ListaPrecios servicio={porNombre("Trámites y documentos")} />
      </Tabs.Content>

      <Tabs.Content value="papel" className="tabs-panel">
        <div className="servicios-columnas">
          <ListaPrecios servicio={porNombre("Tipos de papel")} />
          <article className="servicio-bloque">
            <h3>Engargolados</h3>
            <p className="servicio-desc">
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
          </article>
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}

type OpcionCalc = {
  id: string;
  etiqueta: string;
  unidad: string;
  precio: (cantidad: number) => number;
  detalle: (cantidad: number) => string;
};

// Solo precios reales ya publicados en la lista de Servicios.
const OPCIONES: OpcionCalc[] = [
  {
    id: "copia-carta",
    etiqueta: "Copias tamaño carta",
    unidad: "copias",
    precio: () => 0.3,
    detalle: () => "$0.30 por copia",
  },
  {
    id: "copia-oficio",
    etiqueta: "Copias tamaño oficio",
    unidad: "copias",
    precio: () => 0.5,
    detalle: () => "$0.50 por copia · No aplica mayoreo",
  },
  {
    id: "imp-bn-carta",
    etiqueta: "Impresión B/N carta",
    unidad: "hojas",
    precio: (n) => (n <= 10 ? 1 : n <= 300 ? 0.5 : 0.3),
    detalle: (n) =>
      n <= 10
        ? "$1.00 por hoja (1 a 10 hojas)"
        : n <= 300
          ? "$0.50 por hoja (11 a 300 hojas)"
          : "$0.30 por hoja (301 en adelante)",
  },
  {
    id: "imp-color-tinta",
    etiqueta: "Impresión a color tinta, carta",
    unidad: "hojas",
    precio: () => 6,
    detalle: () => "$6.00 por lado",
  },
  {
    id: "imp-color-laser",
    etiqueta: "Impresión a color láser, carta",
    unidad: "hojas",
    precio: () => 10,
    detalle: () => "$10.00 por lado",
  },
  {
    id: "escaner",
    etiqueta: "Escáner",
    unidad: "hojas",
    precio: () => 5,
    detalle: () => "$5.00 por hoja",
  },
];

export function Calculadora() {
  const [opcionId, setOpcionId] = useState(OPCIONES[2].id);
  const [cantidad, setCantidad] = useState(50);
  const opcion = OPCIONES.find((o) => o.id === opcionId) ?? OPCIONES[0];
  const n = Math.max(1, Math.min(100000, Math.floor(cantidad) || 1));
  const total = useMemo(() => opcion.precio(n) * n, [opcion, n]);

  return (
    <section className="calculadora" aria-labelledby="calc-titulo">
      <h2 id="calc-titulo">
        <Calculator size={24} aria-hidden /> Calcula tu impresión
      </h2>
      <p>Estimado rápido con los precios de la lista. El total final se confirma en tienda.</p>
      <div className="calc-grid">
        <label className="tool-field">
          <span>Servicio</span>
          <select value={opcionId} onChange={(e) => setOpcionId(e.target.value)}>
            {OPCIONES.map((o) => (
              <option key={o.id} value={o.id}>
                {o.etiqueta}
              </option>
            ))}
          </select>
        </label>
        <label className="tool-field">
          <span>Cantidad ({opcion.unidad})</span>
          <input
            type="number"
            min={1}
            max={100000}
            value={cantidad}
            onChange={(e) => setCantidad(Number(e.target.value))}
            inputMode="numeric"
          />
        </label>
        <label className="tool-field calc-slider">
          <span>Ajusta la cantidad</span>
          <input
            type="range"
            min={1}
            max={500}
            value={Math.min(n, 500)}
            onChange={(e) => setCantidad(Number(e.target.value))}
            aria-label="Cantidad con deslizador"
          />
        </label>
        <div className="calc-resultado" role="status">
          <span>
            <Printer size={18} aria-hidden /> {opcion.detalle(n)}
          </span>
          <strong>${total.toFixed(2)} MXN</strong>
          <small>
            {n.toLocaleString("es-MX")} {opcion.unidad}
          </small>
        </div>
      </div>
    </section>
  );
}

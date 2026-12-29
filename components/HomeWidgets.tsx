"use client";

import { useRef, type ReactNode } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

export function Riel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const mover = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.85, 720), behavior: "smooth" });
  };
  return (
    <div className="riel-wrap">
      <div className="riel-botones">
        <button type="button" className="icon-btn riel-btn" aria-label="Ver recomendaciones anteriores" onClick={() => mover(-1)}>
          <ChevronLeft size={22} aria-hidden />
        </button>
        <button type="button" className="icon-btn riel-btn" aria-label="Ver más recomendaciones" onClick={() => mover(1)}>
          <ChevronRight size={22} aria-hidden />
        </button>
      </div>
      <div className="riel" ref={ref}>
        {children}
      </div>
    </div>
  );
}

const TRAMITES = [
  {
    titulo: "Actas: nacimiento, defunción o matrimonio — $100",
    detalle:
      "Te ayudamos a tramitarla en línea en el ciber. Pregunta en tienda qué datos necesitas traer para tu caso.",
  },
  {
    titulo: "RFC — desde $120",
    detalle:
      "Con idCIF $120 (5–10 min, requiere RFC o idCIF), verificable $120 (30 min a 1 h, requiere RFC o CURP), original $160 (1–4 h) y express original $180 (30 min a 1 h).",
  },
  {
    titulo: "Recibo de luz — $25",
    detalle:
      "Requiere el número y el nombre del servicio, tal como vienen en el recibo.",
  },
  {
    titulo: "NSS y constancias del Seguro Social — desde $30",
    detalle:
      "NSS $30 (requiere CURP), constancia de Seguro Social $30 (CURP y NSS), semanas cotizadas $50 (CURP y NSS) y constancia de vigencia de derechos $40 (CURP y NSS).",
  },
  {
    titulo: "Citas SAT y FONACOT — $30",
    detalle:
      "Cita SAT $30 (requiere CURP, teléfono y correo). Cita FONACOT $30 y pre-registro FONACOT $50; revisa en Servicios qué datos necesitas traer.",
  },
];

export function TramitesAccordion() {
  return (
    <Accordion.Root type="single" collapsible className="acordeon">
      {TRAMITES.map((t) => (
        <Accordion.Item key={t.titulo} value={t.titulo} className="acordeon-item">
          <Accordion.Header>
            <Accordion.Trigger className="acordeon-trigger">
              <span>{t.titulo}</span>
              <ChevronDown size={20} aria-hidden className="acordeon-chevron" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="acordeon-content">
            <p>{t.detalle}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

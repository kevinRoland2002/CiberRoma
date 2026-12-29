// Precios reales publicados por Kevin el 2026-12-22; no inventar ni cambiar sin su OK.
export type Precio = { concepto: string; precio: string; nota?: string };
export type Servicio = {
  id: string;
  emoji: string;
  nombre: string;
  descripcion?: string;
  color: "azul" | "amarillo" | "rojo" | "blanco";
  ancho?: "normal" | "doble" | "completo";
  precios: Precio[];
};

export const SERVICIOS: Servicio[] = [
  {
    emoji: "📄",
    id: "copias",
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
    id: "impresion-bn",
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
    id: "ampliacion",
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
    id: "color",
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
    id: "gran-formato",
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
    id: "escaner-pc",
    nombre: "Escáner y uso de PC",
    color: "amarillo",
    precios: [
      { concepto: "Escáner (por hoja)", precio: "$5.00" },
      { concepto: "Uso de PC (cada media hora)", precio: "$5.00" },
    ],
  },
  {
    emoji: "🧾",
    id: "tramites",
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
      { concepto: "Pre-registro en FONACOT", precio: "$50", nota: "Requiere CURP, NSS, RFC, nombre y datos personales como dirección" },
    ],
  },
  {
    emoji: "🗂️",
    id: "papeles",
    nombre: "Tipos de papel",
    descripcion: "Precio del papel solo; la impresión se cobra aparte.",
    color: "blanco",
    precios: [
      { concepto: "Adhesivo", precio: "$5" },
      { concepto: "Adhesivo fotográfico", precio: "$10" },
      { concepto: "Fotográfico", precio: "$10" },
      { concepto: "Opalina delgada", precio: "$2" },
      { concepto: "Opalina gruesa", precio: "$3" },
      { concepto: "Opalina gruesa mate", precio: "$3" },
      { concepto: "Albanene", precio: "$3" },
      { concepto: "Acetato carta", precio: "$5" },
      { concepto: "Acetato oficio", precio: "$6" },
    ],
  },
];

export const ENGARGOLADOS: { arillo: string; capacidad: string; carta: string; oficio: string }[] = [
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


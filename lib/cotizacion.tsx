"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ItemCotizacion = {
  id: number;
  nombre: string;
  marca: string | null;
  precioUnidad: number | null;
  imagen: string | null;
  cantidad: number;
};

type CotizacionCtx = {
  items: ItemCotizacion[];
  totalPiezas: number;
  totalEstimado: number;
  agregar: (item: Omit<ItemCotizacion, "cantidad">) => void;
  quitar: (id: number) => void;
  cambiarCantidad: (id: number, cantidad: number) => void;
  vaciar: () => void;
  enLista: (id: number) => boolean;
  abrirLista: () => void;
  listaAbierta: boolean;
  setListaAbierta: (abierta: boolean) => void;
};

const Ctx = createContext<CotizacionCtx | null>(null);
const CLAVE = "roma-v2-cotizacion";

export function CotizacionProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCotizacion[]>([]);
  const [listaAbierta, setListaAbierta] = useState(false);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    try {
      const guardado = window.localStorage.getItem(CLAVE);
      if (guardado) {
        const parsed = JSON.parse(guardado) as ItemCotizacion[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      /* lista local opcional */
    }
    setCargado(true);
  }, []);

  useEffect(() => {
    if (!cargado) return;
    try {
      window.localStorage.setItem(CLAVE, JSON.stringify(items));
    } catch {
      /* sin persistencia si el navegador la bloquea */
    }
  }, [items, cargado]);

  const agregar = useCallback((item: Omit<ItemCotizacion, "cantidad">) => {
    setItems((prev) => {
      const existe = prev.find((i) => i.id === item.id);
      if (existe) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, cantidad: i.cantidad + 1 } : i,
        );
      }
      return [...prev, { ...item, cantidad: 1 }];
    });
  }, []);

  const quitar = useCallback((id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const cambiarCantidad = useCallback((id: number, cantidad: number) => {
    setItems((prev) =>
      cantidad <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, cantidad } : i)),
    );
  }, []);

  const vaciar = useCallback(() => setItems([]), []);
  const enLista = useCallback(
    (id: number) => items.some((i) => i.id === id),
    [items],
  );
  const abrirLista = useCallback(() => setListaAbierta(true), []);

  const valor = useMemo<CotizacionCtx>(() => {
    const totalPiezas = items.reduce((s, i) => s + i.cantidad, 0);
    const totalEstimado = items.reduce(
      (s, i) => s + (i.precioUnidad ?? 0) * i.cantidad,
      0,
    );
    return {
      items,
      totalPiezas,
      totalEstimado,
      agregar,
      quitar,
      cambiarCantidad,
      vaciar,
      enLista,
      abrirLista,
      listaAbierta,
      setListaAbierta,
    };
  }, [items, agregar, quitar, cambiarCantidad, vaciar, enLista, abrirLista, listaAbierta]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useCotizacion() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCotizacion fuera del provider");
  return ctx;
}

export function enlaceWhatsAppCotizacion(items: ItemCotizacion[]): string {
  const lineas = items.map((i) => {
    const precio =
      i.precioUnidad != null
        ? ` — $${i.precioUnidad.toFixed(2)} c/u`
        : " — precio por confirmar";
    return `• ${i.cantidad} × ${i.nombre}${i.marca ? ` (${i.marca})` : ""}${precio}`;
  });
  const total = items.reduce(
    (s, i) => s + (i.precioUnidad ?? 0) * i.cantidad,
    0,
  );
  const texto = [
    "Hola, Papelería Roma. Quiero cotizar estos productos de su catálogo:",
    "",
    ...lineas,
    "",
    `Total estimado por pieza: $${total.toFixed(2)} MXN (sujeto a disponibilidad y precio de mayoreo).`,
  ].join("\n");
  return `https://wa.me/529624587084?text=${encodeURIComponent(texto)}`;
}

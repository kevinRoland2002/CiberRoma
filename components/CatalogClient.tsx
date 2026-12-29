"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import type { Marca, Producto } from "@/lib/productos";

function Filtros({
  marcas,
  q,
  marca,
}: {
  marcas: Marca[];
  q: string;
  marca: string;
}) {
  return (
    <form className="filtros" action="/catalogo" method="get" role="search">
      <label className="tool-field">
        <span>Buscar producto</span>
        <span className="input-con-icono">
          <Search size={18} aria-hidden />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Ej. cuaderno, pluma…"
            autoComplete="off"
          />
        </span>
      </label>
      <label className="tool-field">
        <span>Marca</span>
        <select name="marca" defaultValue={marca}>
          <option value="">Todas las marcas</option>
          {marcas.map((m) => (
            <option key={m.marca} value={m.marca}>
              {m.marca} ({m.total})
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn btn-rojo">
        <Search size={18} aria-hidden /> Buscar
      </button>
      {(q || marca) && (
        <Link href="/catalogo" className="btn btn-ghost">
          Limpiar filtros
        </Link>
      )}
    </form>
  );
}

export default function CatalogClient({
  productos,
  marcas,
  q,
  marca,
  total,
  pagina,
  totalPaginas,
  children,
}: {
  productos: Producto[];
  marcas: Marca[];
  q: string;
  marca: string;
  total: number;
  pagina: number;
  totalPaginas: number;
  children?: ReactNode;
}) {
  const [vista, setVista] = useState<"grid" | "list">("grid");
  const marcasTop = [...marcas].sort((a, b) => b.total - a.total).slice(0, 10);

  return (
    <div className="catalogo-layout">
      <aside className="catalogo-sidebar" aria-label="Filtros del catálogo">
        <h2>
          <SlidersHorizontal size={20} aria-hidden /> Filtros
        </h2>
        <Filtros marcas={marcas} q={q} marca={marca} />
        <div className="sidebar-ayuda">
          <p>
            <strong>¿Compras por mayoreo?</strong>
          </p>
          <p>
            Agrega productos a tu cotización y envía la lista por WhatsApp a la
            papelería: +52 962 458 7084.
          </p>
        </div>
      </aside>

      <div className="catalogo-main">
        <div className="catalogo-toolbar">
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button type="button" className="btn btn-ghost btn-filtros-movil">
                <SlidersHorizontal size={18} aria-hidden /> Filtros
                {(q || marca) && <span className="badge">1</span>}
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="dialog-overlay" />
              <Dialog.Content className="drawer drawer-izquierda" aria-describedby="filtros-desc">
                <div className="drawer-head">
                  <Dialog.Title>Filtros</Dialog.Title>
                  <Dialog.Close className="icon-btn" aria-label="Cerrar filtros">
                    <X size={22} aria-hidden />
                  </Dialog.Close>
                </div>
                <p id="filtros-desc" className="drawer-desc">
                  Busca por nombre o filtra por marca.
                </p>
                <Filtros marcas={marcas} q={q} marca={marca} />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

          <p className="catalog-count" role="status">
            {total.toLocaleString("es-MX")} productos · Página {pagina} de{" "}
            {totalPaginas}
          </p>

          <div className="vista-toggle" role="group" aria-label="Cambiar vista">
            <button
              type="button"
              className={vista === "grid" ? "activa" : ""}
              aria-pressed={vista === "grid"}
              onClick={() => setVista("grid")}
            >
              <LayoutGrid size={18} aria-hidden /> Cuadrícula
            </button>
            <button
              type="button"
              className={vista === "list" ? "activa" : ""}
              aria-pressed={vista === "list"}
              onClick={() => setVista("list")}
            >
              <List size={18} aria-hidden /> Lista
            </button>
          </div>
        </div>

        {marcasTop.length > 0 && (
          <div className="chips-marcas" aria-label="Marcas frecuentes">
            <Link
              href={q ? `/catalogo?q=${encodeURIComponent(q)}` : "/catalogo"}
              className={`chip${!marca ? " chip-activo" : ""}`}
            >
              Todas
            </Link>
            {marcasTop.map((m) => {
              const params = new URLSearchParams();
              if (q) params.set("q", q);
              params.set("marca", m.marca);
              return (
                <Link
                  key={m.marca}
                  href={`/catalogo?${params.toString()}`}
                  className={`chip${marca === m.marca ? " chip-activo" : ""}`}
                >
                  {m.marca} · {m.total}
                </Link>
              );
            })}
          </div>
        )}

        <div className={vista === "grid" ? "product-grid" : "product-list"}>
          {productos.map((p) => (
            <ProductCard key={p.id} producto={p} vista={vista} />
          ))}
        </div>

        {children}
      </div>
    </div>
  );
}

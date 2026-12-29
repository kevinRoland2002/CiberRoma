"use client";

import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { MessageCircle, Minus, Plus, Trash2, X } from "lucide-react";
import { enlaceWhatsAppCotizacion, useCotizacion } from "@/lib/cotizacion";

const ICONO =
  "https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png";

export default function QuoteDrawer() {
  const {
    items,
    totalEstimado,
    cambiarCantidad,
    quitar,
    vaciar,
    listaAbierta,
    setListaAbierta,
  } = useCotizacion();

  return (
    <Dialog.Root open={listaAbierta} onOpenChange={setListaAbierta}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="drawer" aria-describedby="drawer-desc">
          <div className="drawer-head">
            <Dialog.Title>Mi cotización</Dialog.Title>
            <Dialog.Close className="icon-btn" aria-label="Cerrar cotización">
              <X size={22} aria-hidden />
            </Dialog.Close>
          </div>
          <p id="drawer-desc" className="drawer-desc">
            Arma tu lista y envíala por WhatsApp a la papelería para confirmar
            disponibilidad y precio de mayoreo.
          </p>

          {items.length === 0 ? (
            <div className="drawer-vacio">
              <Image src={ICONO} alt="" width={84} height={84} />
              <p>Tu lista está vacía.</p>
              <p>Agrega productos desde el catálogo con el botón «Agregar».</p>
              <Link
                href="/catalogo"
                className="btn btn-rojo"
                onClick={() => setListaAbierta(false)}
              >
                Ir al catálogo
              </Link>
            </div>
          ) : (
            <>
              <ul className="drawer-lista">
                {items.map((i) => (
                  <li key={i.id} className="drawer-item">
                    <div className="drawer-item-media">
                      {i.imagen ? (
                        <Image src={i.imagen} alt="" fill sizes="64px" />
                      ) : (
                        <Image src={ICONO} alt="" width={40} height={40} />
                      )}
                    </div>
                    <div className="drawer-item-info">
                      <p className="drawer-item-nombre">{i.nombre}</p>
                      <p className="drawer-item-precio">
                        {i.precioUnidad != null
                          ? `$${i.precioUnidad.toFixed(2)} / pieza`
                          : "Precio por confirmar"}
                      </p>
                      <div className="qty">
                        <button
                          type="button"
                          aria-label={`Quitar una pieza de ${i.nombre}`}
                          onClick={() => cambiarCantidad(i.id, i.cantidad - 1)}
                        >
                          <Minus size={16} aria-hidden />
                        </button>
                        <span aria-label={`Cantidad: ${i.cantidad}`}>
                          {i.cantidad}
                        </span>
                        <button
                          type="button"
                          aria-label={`Agregar una pieza de ${i.nombre}`}
                          onClick={() => cambiarCantidad(i.id, i.cantidad + 1)}
                        >
                          <Plus size={16} aria-hidden />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn drawer-quitar"
                      aria-label={`Quitar ${i.nombre} de la lista`}
                      onClick={() => quitar(i.id)}
                    >
                      <Trash2 size={18} aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="drawer-total">
                <span>Total estimado por pieza</span>
                <strong>${totalEstimado.toFixed(2)} MXN</strong>
              </div>
              <p className="drawer-nota">
                Estimado con precio por pieza; en tienda te confirman
                disponibilidad y mayoreo.
              </p>
              <a
                className="btn btn-verde drawer-enviar"
                href={enlaceWhatsAppCotizacion(items)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={20} aria-hidden />
                Enviar por WhatsApp a la papelería
              </a>
              <button type="button" className="btn btn-ghost" onClick={vaciar}>
                Vaciar lista
              </button>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

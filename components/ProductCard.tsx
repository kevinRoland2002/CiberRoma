"use client";

import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Eye, Plus, X } from "lucide-react";
import { formatoMXN, imagenUrl, type Producto } from "@/lib/productos";
import { useCotizacion } from "@/lib/cotizacion";

const ICONO =
  "https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png";

export default function ProductCard({
  producto,
  vista = "grid",
}: {
  producto: Producto;
  vista?: "grid" | "list" | "rail";
}) {
  const { agregar, enLista, abrirLista } = useCotizacion();
  const src = imagenUrl(producto.imagen_principal);
  const unidad = formatoMXN(producto.precio_unidad);
  const paquete = formatoMXN(producto.precio_paquete);
  const mayoreo = formatoMXN(producto.precio_mayoreo);
  const yaEnLista = enLista(producto.id);

  const agregarProducto = () =>
    agregar({
      id: producto.id,
      nombre: producto.nombre,
      marca: producto.marca,
      precioUnidad:
        producto.precio_unidad != null ? Number(producto.precio_unidad) : null,
      imagen: src,
    });

  return (
    <article className={`product-card vista-${vista}`}>
      <div className="product-media">
        {src ? (
          <Image
            src={src}
            alt={producto.nombre}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 280px"
            className="product-img"
          />
        ) : (
          <div className="product-placeholder" aria-hidden="true">
            <Image src={ICONO} alt="" width={72} height={72} />
            <span>Foto en camino</span>
          </div>
        )}
        {producto.marca && <span className="product-brand">{producto.marca}</span>}
      </div>

      <div className="product-body">
        <h3 className="product-name">{producto.nombre}</h3>
        <div className="product-prices">
          {unidad && (
            <p className="price-main">
              {unidad} <span>/ pieza</span>
            </p>
          )}
          {paquete && <p className="price-alt">Paquete: {paquete}</p>}
          {mayoreo && <p className="price-alt">Mayoreo: {mayoreo}</p>}
          {!unidad && !paquete && !mayoreo && (
            <p className="price-alt">Pregunta el precio en tienda</p>
          )}
        </div>

        <div className="product-actions">
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                aria-label={`Vista rápida de ${producto.nombre}`}
              >
                <Eye size={17} aria-hidden /> Ver
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="dialog-overlay" />
              <Dialog.Content className="quickview" aria-describedby="quickview-desc">
                <Dialog.Close className="icon-btn quickview-cerrar" aria-label="Cerrar vista rápida">
                  <X size={22} aria-hidden />
                </Dialog.Close>
                <div className="quickview-media">
                  {src ? (
                    <Image
                      src={src}
                      alt={producto.nombre}
                      fill
                      sizes="(max-width: 640px) 90vw, 420px"
                      className="product-img"
                    />
                  ) : (
                    <div className="product-placeholder" aria-hidden="true">
                      <Image src={ICONO} alt="" width={96} height={96} />
                      <span>Foto en camino</span>
                    </div>
                  )}
                </div>
                <div className="quickview-info">
                  {producto.marca && <p className="quickview-marca">{producto.marca}</p>}
                  <Dialog.Title className="quickview-titulo">{producto.nombre}</Dialog.Title>
                  <p id="quickview-desc" className="quickview-desc">
                    Precios en pesos mexicanos. La disponibilidad puede variar en
                    tienda; agrégalo a tu cotización y confírmalo por WhatsApp.
                  </p>
                  <dl className="quickview-precios">
                    {unidad && (
                      <div><dt>Por pieza</dt><dd>{unidad}</dd></div>
                    )}
                    {paquete && (
                      <div><dt>Paquete</dt><dd>{paquete}</dd></div>
                    )}
                    {mayoreo && (
                      <div><dt>Mayoreo</dt><dd>{mayoreo}</dd></div>
                    )}
                    {!unidad && !paquete && !mayoreo && (
                      <div><dt>Precio</dt><dd>Pregunta en tienda</dd></div>
                    )}
                  </dl>
                  <button
                    type="button"
                    className="btn btn-rojo"
                    onClick={() => {
                      agregarProducto();
                      abrirLista();
                    }}
                  >
                    <Plus size={18} aria-hidden /> Agregar a mi cotización
                  </button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

          <button
            type="button"
            className={`btn btn-sm ${yaEnLista ? "btn-verde" : "btn-azul"}`}
            onClick={agregarProducto}
            aria-label={`Agregar ${producto.nombre} a mi cotización`}
          >
            {yaEnLista ? (
              <><Check size={17} aria-hidden /> En tu lista</>
            ) : (
              <><Plus size={17} aria-hidden /> Agregar</>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

import Image from "next/image";
import { formatoMXN, imagenUrl, type Producto } from "@/lib/productos";

export default function ProductCard({ producto }: { producto: Producto }) {
  const src = imagenUrl(producto.imagen_principal);
  const unidad = formatoMXN(producto.precio_unidad);
  const paquete = formatoMXN(producto.precio_paquete);
  const mayoreo = formatoMXN(producto.precio_mayoreo);

  return (
    <article className="product-card">
      <div className="product-media">
        {src ? (
          <Image
            src={src}
            alt={producto.nombre}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
            className="product-img"
          />
        ) : (
          <div className="product-placeholder" aria-hidden="true">
            <Image src="https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png" alt="" width={84} height={84} />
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
      </div>
    </article>
  );
}

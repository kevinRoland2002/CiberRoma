import Image from "next/image";
import { formatoMXN, imagenUrl, type Producto } from "@/lib/productos";

export default function ProductCard({ producto }: { producto: Producto }) {
  const img = imagenUrl(producto.imagen_principal);
  const pieza = formatoMXN(producto.precio_unidad);
  const paquete = formatoMXN(producto.precio_paquete);
  const mayoreo = formatoMXN(producto.precio_mayoreo);
  return (
    <article className="product-card">
      <div className="product-photo">
        {img ? (
          <Image
            src={img}
            alt={producto.nombre}
            width={320}
            height={320}
            sizes="(max-width: 720px) 44vw, 240px"
          />
        ) : (
          <span className="product-sin-foto">Sin foto</span>
        )}
      </div>
      <div className="product-body">
        {producto.marca && <p className="product-brand">{producto.marca}</p>}
        <h3 className="product-name">{producto.nombre}</h3>
        <ul className="product-prices">
          {pieza && (
            <li>
              <span>Pieza</span>
              <strong>{pieza}</strong>
            </li>
          )}
          {paquete && (
            <li>
              <span>Paquete</span>
              <strong>{paquete}</strong>
            </li>
          )}
          {mayoreo && (
            <li>
              <span>Mayoreo</span>
              <strong>{mayoreo}</strong>
            </li>
          )}
          {!pieza && !paquete && !mayoreo && (
            <li>
              <span>Precio</span>
              <strong>Pregunta en tienda</strong>
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}

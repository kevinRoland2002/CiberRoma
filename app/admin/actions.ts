"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { put } from "@vercel/blob";
import { obtenerSesion, origenValido } from "@/lib/auth";
import { getSqlAdmin, registrarCambio, slugify } from "@/lib/admin";

/*
  Cada mutación verifica sesión autorizada y Origin antes de tocar datos.
  Los errores que ve el usuario son genéricos; el detalle queda en el
  servidor. Todo cambio se registra en admin_cambios.
*/

async function exigirSesion() {
  const sesion = await obtenerSesion();
  if (!sesion || !(await origenValido())) {
    redirect("/admin?error=acceso");
  }
  return sesion;
}

function volverA(formData: FormData, aviso: string): never {
  const q = String(formData.get("_q") ?? "");
  const estado = String(formData.get("_estado") ?? "todos");
  const pagina = String(formData.get("_pagina") ?? "1");
  const params = new URLSearchParams({ aviso });
  if (q) params.set("q", q);
  if (estado !== "todos") params.set("estado", estado);
  if (pagina !== "1") params.set("pagina", pagina);
  redirect(`/admin?${params}`);
}

function precioValido(valor: string): number | null | "invalido" {
  const limpio = valor.trim().replace(/^\$/, "").replace(/,/g, "");
  if (limpio === "") return null;
  const n = Number(limpio);
  if (!Number.isFinite(n) || n < 0 || n > 999999) return "invalido";
  return Math.round(n * 100) / 100;
}

function textoPrecio(valor: unknown): string | null {
  return valor == null ? null : String(valor);
}

export async function guardarProducto(formData: FormData) {
  const sesion = await exigirSesion();
  const sql = getSqlAdmin();
  if (!sql) volverA(formData, "sin-base");

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) volverA(formData, "error");

  const nombre = String(formData.get("nombre") ?? "").trim().slice(0, 200);
  const marcaNueva = String(formData.get("marca_nueva") ?? "").trim().slice(0, 80);
  const marcaIdRaw = String(formData.get("marca_id") ?? "");
  const activo = formData.get("activo") === "on";

  const precios = {
    precio_unidad: precioValido(String(formData.get("precio_unidad") ?? "")),
    precio_paquete: precioValido(String(formData.get("precio_paquete") ?? "")),
    precio_mayoreo: precioValido(String(formData.get("precio_mayoreo") ?? "")),
  };
  if (Object.values(precios).includes("invalido")) volverA(formData, "precio");

  try {
    const actuales = await sql!.query(
      `SELECT p.nombre, p.marca_id, m.nombre AS marca, p.precio_unidad,
              p.precio_paquete, p.precio_mayoreo, p.activo
       FROM productos p LEFT JOIN marcas m ON m.id = p.marca_id
       WHERE p.id = $1`,
      [id],
    );
    if (actuales.length === 0) volverA(formData, "error");
    const actual = actuales[0];

    // Marca: nueva tiene prioridad; si no, la seleccionada; vacío = sin marca.
    let marcaId: number | null = null;
    let marcaNombre: string | null = null;
    if (marcaNueva) {
      const slug = slugify(marcaNueva) || "marca";
      const filas = await sql!.query(
        `INSERT INTO marcas (nombre, slug) VALUES ($1, $2)
         ON CONFLICT (nombre) DO UPDATE SET nombre = EXCLUDED.nombre
         RETURNING id, nombre`,
        [marcaNueva, slug],
      );
      marcaId = filas[0].id as number;
      marcaNombre = filas[0].nombre as string;
    } else if (marcaIdRaw) {
      const mid = Number(marcaIdRaw);
      if (Number.isInteger(mid) && mid > 0) {
        const filas = await sql!.query(
          "SELECT id, nombre FROM marcas WHERE id = $1",
          [mid],
        );
        if (filas.length > 0) {
          marcaId = filas[0].id as number;
          marcaNombre = filas[0].nombre as string;
        }
      }
    }

    await sql!.query(
      `UPDATE productos
       SET nombre = $2, marca_id = $3, precio_unidad = $4,
           precio_paquete = $5, precio_mayoreo = $6, activo = $7,
           actualizado_en = now()
       WHERE id = $1`,
      [
        id,
        nombre || null,
        marcaId,
        precios.precio_unidad,
        precios.precio_paquete,
        precios.precio_mayoreo,
        activo,
      ],
    );

    const cambios: [string, string | null, string | null][] = [
      ["nombre", textoPrecio(actual.nombre), nombre || null],
      ["marca", textoPrecio(actual.marca), marcaNombre],
      ["precio_unidad", textoPrecio(actual.precio_unidad), textoPrecio(precios.precio_unidad)],
      ["precio_paquete", textoPrecio(actual.precio_paquete), textoPrecio(precios.precio_paquete)],
      ["precio_mayoreo", textoPrecio(actual.precio_mayoreo), textoPrecio(precios.precio_mayoreo)],
      ["activo", String(actual.activo), String(activo)],
    ];
    for (const [campo, antes, despues] of cambios) {
      if (antes !== despues) {
        await registrarCambio(sesion.email, id, campo, antes, despues);
      }
    }
  } catch {
    volverA(formData, "error");
  }

  revalidatePath("/catalogo");
  revalidatePath("/");
  volverA(formData, "guardado");
}

const TIPOS_FOTO: Record<string, { ext: string; firma: (b: Buffer) => boolean }> = {
  "image/jpeg": {
    ext: "jpg",
    firma: (b) => b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  },
  "image/png": {
    ext: "png",
    firma: (b) =>
      b.length > 8 &&
      b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  },
  "image/webp": {
    ext: "webp",
    firma: (b) =>
      b.length > 12 &&
      b.subarray(0, 4).toString("ascii") === "RIFF" &&
      b.subarray(8, 12).toString("ascii") === "WEBP",
  },
};
const MAX_FOTO_BYTES = 5 * 1024 * 1024;

export async function subirFoto(formData: FormData) {
  const sesion = await exigirSesion();
  const sql = getSqlAdmin();
  if (!sql) volverA(formData, "sin-base");
  const blobStoreId = process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN_STORE_ID;
  if (!process.env.BLOB_READ_WRITE_TOKEN && !blobStoreId) volverA(formData, "sin-blob");

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) volverA(formData, "error");

  const archivo = formData.get("foto");
  if (!(archivo instanceof File) || archivo.size === 0) volverA(formData, "foto");
  if (archivo.size > MAX_FOTO_BYTES) volverA(formData, "foto-grande");
  const tipo = TIPOS_FOTO[archivo.type];
  if (!tipo) volverA(formData, "foto-tipo");

  const bytes = Buffer.from(await archivo.arrayBuffer());
  // No basta el tipo declarado: se verifica la firma real del archivo.
  if (!tipo.firma(bytes)) volverA(formData, "foto-tipo");

  try {
    const existe = await sql!.query("SELECT id FROM productos WHERE id = $1", [id]);
    if (existe.length === 0) volverA(formData, "error");

    const nombreArchivo = `productos/${id}-${randomBytes(8).toString("hex")}.${tipo.ext}`;
    const blob = await put(nombreArchivo, bytes, {
      access: "public",
      contentType: archivo.type,
      addRandomSuffix: false,
      ...(blobStoreId ? { storeId: blobStoreId } : {}),
    });

    const anterior = await sql!.query(
      `SELECT ruta FROM producto_imagenes
       WHERE producto_id = $1 ORDER BY es_principal DESC, orden, id LIMIT 1`,
      [id],
    );
    await sql!.query(
      "UPDATE producto_imagenes SET es_principal = false WHERE producto_id = $1",
      [id],
    );
    await sql!.query(
      `INSERT INTO producto_imagenes (producto_id, ruta, orden, es_principal)
       VALUES ($1, $2, 0, true)
       ON CONFLICT (producto_id, ruta) DO UPDATE SET es_principal = true, orden = 0`,
      [id, blob.url],
    );
    await registrarCambio(
      sesion.email,
      id,
      "foto",
      anterior[0]?.ruta ? String(anterior[0].ruta) : null,
      blob.url,
    );
  } catch {
    volverA(formData, "error");
  }

  revalidatePath("/catalogo");
  revalidatePath("/");
  volverA(formData, "foto-guardada");
}

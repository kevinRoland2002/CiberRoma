import { NextResponse } from "next/server";
import { cerrarSesion, origenValido } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const origen = new URL(req.url).origin;
  if (!(await origenValido())) {
    return NextResponse.redirect(new URL("/admin", origen), 303);
  }
  await cerrarSesion();
  return NextResponse.redirect(new URL("/admin", origen), 303);
}

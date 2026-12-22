import { NextResponse } from "next/server";
import { authConfigurado, ipDePeticion, limiteExcedido, urlLoginGoogle } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const origen = new URL(req.url).origin;
  if (!authConfigurado() || limiteExcedido(`login:${ipDePeticion(req)}`)) {
    return NextResponse.redirect(new URL("/admin?error=config", origen));
  }
  return NextResponse.redirect(await urlLoginGoogle(origen));
}

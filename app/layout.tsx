import type { Metadata } from "next";
import { Fraunces, Archivo } from "next/font/google";
import Shell from "@/components/Shell";
import { CotizacionProvider } from "@/lib/cotizacion";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Archivo({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Papelería y Ciber “ROMA” · Versión 2",
    template: "%s · Papelería y Ciber “ROMA”",
  },
  description:
    "Papelería, artículos escolares y de oficina, y servicios de ciber. Busca en el catálogo, arma tu cotización y envíala por WhatsApp.",
  icons: {
    icon: "https://cdn.jsdelivr.net/gh/kevinRoland2002/CiberRoma@main/Assets/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body>
        <CotizacionProvider>
          <Shell>{children}</Shell>
        </CotizacionProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Fraunces, Archivo } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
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
    "Papelería, artículos escolares y de oficina, y servicios de ciber. Explora el catálogo con precios por pieza, paquete y mayoreo.",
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
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

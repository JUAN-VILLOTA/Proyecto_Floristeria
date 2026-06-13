import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { ESLOGAN, NOMBRE_NEGOCIO } from "@/config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: `${NOMBRE_NEGOCIO} — Floristería a la medida`,
  description: `${ESLOGAN}. Ramos curados según tu presupuesto y la ocasión. Pedidos por WhatsApp.`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${cormorant.variable} ${inter.variable} flex min-h-screen flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

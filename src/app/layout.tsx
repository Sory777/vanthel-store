import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Atmosphere } from "@/components/effects/Atmosphere";
import { AmbientSound } from "@/components/effects/AmbientSound";

const display = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display"
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vanthel.store"),
  title: {
    default: "VANTHEL · El Árbol de Sandías",
    template: "%s · VANTHEL"
  },
  description:
    "VANTHEL: El Árbol de Sandías. Indumentaria de fantasía oscura — playeras, sudaderas y gorras nacidas del bosque maldito. Probador virtual con IA.",
  keywords: ["VANTHEL", "ropa fantasía oscura", "streetwear gótico", "probador virtual IA", "moda terror"],
  openGraph: {
    title: "VANTHEL · El Árbol de Sandías",
    description: "Indumentaria de fantasía oscura nacida del bosque maldito.",
    type: "website",
    locale: "es_MX"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="relative min-h-screen overflow-x-hidden">
        <Atmosphere />
        <Navbar />
        <main className="relative z-10 pt-20">{children}</main>
        <Footer />
        <AmbientSound />
      </body>
    </html>
  );
}

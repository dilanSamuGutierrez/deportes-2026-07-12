import type { Metadata } from "next";
import { Anton, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const metadata: Metadata = {
  title: "FORJA Athletic Club — Entrena como se entrena de verdad",
  description:
    "Club de entrenamiento de alto rendimiento. Fuerza, disciplina y resultados medibles. Reserva tu primera sesión gratis."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${anton.variable} ${grotesk.variable}`}>
      <body className="font-sans">
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          {children}
          <WhatsAppButton />
          <BackToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}

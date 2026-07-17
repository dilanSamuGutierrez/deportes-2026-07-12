"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { IMG } from "@/lib/images";
import MagneticButton from "./MagneticButton";

/**
 * CTA FINAL — pantalla completa con imagen de fondo, marquee
 * tipográfico y formulario INLINE (una sola línea) de registro.
 */
export default function CTAFinal() {
  const [sent, setSent] = useState(false);
  const [val, setVal] = useState("");

  return (
    <section id="cta" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Image src={IMG.cta} alt="Atletas al amanecer en pista" fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-ink/80" />

      {/* Marquee de fondo */}
      <div className="pointer-events-none absolute top-10 w-full overflow-hidden opacity-20">
        <div className="flex w-max animate-marquee-fast">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="whitespace-nowrap pr-10 font-display text-[12vw] uppercase leading-none">
              Empieza hoy · Sin excusas ·
            </span>
          ))}
        </div>
      </div>

      <div className="noise relative z-10 mx-auto w-full max-w-5xl px-5 py-32 text-center md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl uppercase leading-[0.95] md:text-8xl"
        >
          Tu primera sesión <span className="text-ember">ya está pagada</span>
        </motion.h2>
        <p className="mx-auto mt-6 max-w-xl text-bone/60">
          Déjanos tu WhatsApp y un coach te escribe hoy mismo para agendar tu evaluación y tu primera clase. Sin compromiso.
        </p>

        {sent ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-10 max-w-md border border-ember bg-ember/10 px-6 py-5 font-display uppercase tracking-widest text-ember"
          >
            ¡Listo! Te escribimos en menos de 2 horas.
          </motion.p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (val.trim().length >= 8) setSent(true);
            }}
            className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row sm:gap-0 sm:border sm:border-bone/30 sm:bg-ink/60 sm:p-2 sm:backdrop-blur"
          >
            <input
              type="tel"
              required
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder="Tu número de WhatsApp"
              className="flex-1 border border-bone/30 bg-ink/60 px-5 py-4 text-bone outline-none backdrop-blur placeholder:text-bone/40 focus:border-ember sm:border-0 sm:bg-transparent"
            />
            <button
              type="submit"
              className="bg-ember px-8 py-4 font-display uppercase tracking-widest text-ink transition hover:bg-bone"
            >
              Quiero entrar
            </button>
          </form>
        )}

        <div className="mt-14">
          <MagneticButton
            href="https://wa.me/5215500000000"
            className="border border-bone/30 px-8 py-4 text-sm uppercase tracking-widest text-bone/70 transition hover:border-ember hover:text-ember"
          >
            O escríbenos directo por WhatsApp
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

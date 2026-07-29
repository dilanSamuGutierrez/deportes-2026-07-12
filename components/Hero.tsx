"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { IMG } from "@/lib/images";
import MagneticButton from "./MagneticButton";

/**
 * HERO tipográfico estilo "securify": palabras gigantes escalonadas
 * ancladas a la SECCIÓN (capa absolute inset-0), imagen central detrás,
 * stat blocks con divisores diagonales. En móvil todo pasa a flujo
 * normal apilado y la imagen va full-bleed (borde a borde).
 */
function Stat({
  n,
  label,
  align = "left",
  className = ""
}: {
  n: string;
  label: string;
  align?: "left" | "right";
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${align === "right" ? "items-end text-right" : ""} ${className}`}>
      <span className={`h-px w-20 bg-bone/40 ${align === "right" ? "-rotate-[20deg]" : "rotate-[20deg]"}`} />
      <span className="font-display text-2xl text-ember lg:text-3xl">{n}</span>
      <span className="max-w-[130px] text-[11px] uppercase leading-snug tracking-widest text-bone/50">{label}</span>
    </div>
  );
}

const wordAnim = (delay: number) => ({
  initial: { opacity: 0, y: 70 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.85, ease: [0.22, 1, 0.36, 1] as const }
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const fade = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="noise relative overflow-hidden bg-ink pt-28 lg:h-[100svh] lg:min-h-[680px] lg:pt-0"
    >
      {/* ===== DESKTOP (lg+): composición absoluta ===== */}

      {/* Imagen central, detrás de la tipografía */}
      {/* Imagen central, detrás de la tipografía */}
<motion.div
  style={{ y: yImg }}
  className="hidden lg:absolute lg:inset-y-0 lg:left-1/2 lg:z-0 lg:block lg:h-full lg:w-[42vw] lg:-translate-x-1/2"
>
  <motion.div
    style={{ scale: scaleImg }}
    className="absolute inset-0 overflow-hidden"
  >
    <Image
      src={IMG.heroCut}
      alt="BRIEF: foto vertical — atleta en plena sentadilla con barra cargada, gimnasio oscuro, luz dura lateral naranja, sudor visible, plano medio frontal"
      fill
      priority
      className="object-contain object-bottom"
      sizes="42vw"
    />
  </motion.div>

  {/* Luz suave */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,120,40,0.18)_0%,transparent_70%)]" />

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-ink/10" />
</motion.div>

      {/* Capa de palabras gigantes: ocupa TODA la sección */}
      <motion.div style={{ opacity: fade }} className="hidden lg:absolute lg:inset-0 lg:z-10 lg:block">
        <motion.h1
          {...wordAnim(0.1)}
          className="absolute left-[6%] top-[12%] font-display text-[12vw] lowercase leading-[0.9] tracking-[-0.04em] text-bone"
        >
          fuerza
        </motion.h1>
        <motion.p
          {...wordAnim(0.28)}
          className="absolute right-[4%] top-[38%] font-display text-[11vw] lowercase leading-[0.9] tracking-[-0.04em] text-stroke"
        >
          disciplina
        </motion.p>
        <motion.p
          {...wordAnim(0.46)}
          className="absolute bottom-[8%] left-[20%] font-display text-[12vw] lowercase leading-[0.9] tracking-[-0.04em] text-ember"
        >
          resultado
        </motion.p>
      </motion.div>

      {/* Stats en bordes (solo desktop) */}
      <div className="hidden lg:absolute lg:right-8 lg:top-28 lg:z-20 lg:block">
        <Stat n="2.4K" label="miembros activos hoy" align="right" />
      </div>
      <div className="hidden lg:absolute lg:left-8 lg:top-1/2 lg:z-20 lg:block lg:-translate-y-1/2">
        <Stat n="12" label="años forjando atletas" />
      </div>
      <div className="hidden lg:absolute lg:bottom-[10%] lg:left-8 lg:z-20 lg:block">
        <Stat n="94%" label="alcanza su meta en 6 meses" />
      </div>

      {/* CTA desktop: esquina inferior derecha */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.7 }}
        className="hidden lg:absolute lg:bottom-10 lg:right-[4%] lg:z-20 lg:flex lg:max-w-xs lg:flex-col lg:items-end lg:gap-4"
      >
        <p className="text-right text-sm text-bone/60">
          Entrenamiento de alto rendimiento con coaches certificados. Tu primera sesión corre por nuestra cuenta.
        </p>
        <MagneticButton
          href="#cta"
          className="bg-ember px-8 py-4 font-display text-lg uppercase tracking-wide text-ink transition-colors hover:bg-bone"
        >
          Reservar sesión gratis
        </MagneticButton>
      </motion.div>

      {/* ===== MÓVIL / TABLET (<lg): flujo apilado ===== */}
      <div className="lg:hidden">
        <div className="px-5">
          <motion.h1 {...wordAnim(0.1)} className="font-display text-[20vw] lowercase leading-[0.92] tracking-[-0.04em] text-bone">
            fuerza
          </motion.h1>
          <motion.p {...wordAnim(0.24)} className="font-display text-[20vw] lowercase leading-[0.92] tracking-[-0.04em] text-stroke">
            disciplina
          </motion.p>
          <motion.p {...wordAnim(0.38)} className="font-display text-[20vw] lowercase leading-[0.92] tracking-[-0.04em] text-ember">
            resultado
          </motion.p>
        </div>

        {/* Imagen full-bleed, sin bordes */}
      <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative mt-8 h-[46vh] w-full overflow-hidden"
        >
          <motion.div style={{ scale: scaleImg }} className="absolute inset-0">
            <Image
              src={IMG.heroCut}
              alt="BRIEF: foto vertical — atleta en plena sentadilla con barra cargada, gimnasio oscuro, luz dura lateral naranja, sudor visible, plano medio frontal"
              fill
              priority
              className="object-cover object-center scale-[1.05] contrast-110 brightness-[1.05] saturate-110"
              sizes="100vw"
            />
          </motion.div>

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,.18)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        </motion.div>

        <div className="flex items-start justify-between gap-4 px-5 pt-8">
          <Stat n="12" label="años forjando atletas" />
          <Stat n="2.4K" label="miembros activos" />
          <Stat n="94%" label="alcanza su meta" align="right" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="flex flex-col items-center gap-5 px-5 pb-16 pt-10 text-center"
        >
          <p className="max-w-xs text-sm text-bone/60">
            Entrenamiento de alto rendimiento con coaches certificados. Tu primera sesión corre por nuestra cuenta.
          </p>
          <MagneticButton
            href="#cta"
            className="w-full bg-ember px-8 py-4 text-center font-display text-lg uppercase tracking-wide text-ink"
          >
            Reservar sesión gratis
          </MagneticButton>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}

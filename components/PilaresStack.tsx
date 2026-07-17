"use client";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { IMG } from "@/lib/images";

/**
 * SOLUCIÓN — sticky stack de cards: 4 pilares del método FORJA
 * apilándose una sobre otra al hacer scroll.
 */
const PILARES = [
  {
    n: "01",
    t: "Evaluación real",
    d: "Antes de tocar una barra medimos movilidad, fuerza base y composición. Tu programa nace de datos, no de plantillas.",
    img: IMG.pilar1
  },
  {
    n: "02",
    t: "Programación periodizada",
    d: "Bloques de 6 semanas con progresión de cargas planificada. Cada sesión tiene un porqué dentro del plan.",
    img: IMG.pilar2
  },
  {
    n: "03",
    t: "Coaching en sala",
    d: "Máximo 12 atletas por clase. Tu técnica se corrige en la repetición, no en un PDF.",
    img: IMG.pilar3
  },
  {
    n: "04",
    t: "Medición constante",
    d: "PRs, tiempos y volumen registrados en tu perfil. Lo que se mide, mejora. Lo que no, se estanca.",
    img: IMG.pilar4
  }
];

function Card({ p, i, progress }: { p: (typeof PILARES)[number]; i: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (PILARES.length - 1 - i) * 0.04;
  const scale = useTransform(progress, [i / PILARES.length, 1], [1, targetScale]);

  return (
    <div className="sticky top-24 flex justify-center md:top-28" style={{ zIndex: i + 1 }}>
      <motion.article
        style={{ scale, top: `${i * 22}px` }}
        className="relative grid w-full max-w-5xl overflow-hidden border border-bone/15 bg-steel md:grid-cols-[1.1fr_1fr]"
      >
        <div className="p-8 md:p-12">
          <span className="font-display text-6xl text-ember/30 md:text-8xl">{p.n}</span>
          <h3 className="mt-4 font-display text-3xl uppercase leading-none md:text-5xl">{p.t}</h3>
          <p className="mt-5 max-w-md text-bone/60">{p.d}</p>
        </div>
        <div className="relative h-56 md:h-auto">
          <Image src={p.img} alt={p.t} fill className="object-cover" sizes="(max-width:768px) 100vw, 40vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-steel via-transparent to-transparent" />
        </div>
      </motion.article>
    </div>
  );
}

export default function PilaresStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="metodo" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-ember">La solución</p>
        <h2 className="font-display text-4xl uppercase leading-[0.95] md:text-7xl">
          El método <span className="text-ember">FORJA</span>: cuatro pilares
        </h2>
      </div>

      <div ref={ref} className="mx-auto mt-16 max-w-7xl space-y-24 px-5 pb-[10vh] md:px-8">
        {PILARES.map((p, i) => (
          <Card key={p.n} p={p} i={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

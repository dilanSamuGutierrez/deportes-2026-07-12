"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * CONSECUENCIAS — párrafo con reveal por carácter ligado al scroll
 * (patrón Prisma): cada letra pasa de opacidad 0.15 a 1.
 */
const TEXTO =
  "Cada semana que pospones es fuerza que no construyes, energía que no recuperas y una versión tuya que se queda en pausa. El año que viene vas a desear haber empezado hoy.";

function CharReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const chars = text.split("");

  return (
    <p ref={ref} className="max-w-5xl font-display text-3xl uppercase leading-[1.15] md:text-6xl">
      {chars.map((c, i) => (
        <Char key={i} c={c} i={i} total={chars.length} progress={scrollYProgress} />
      ))}
    </p>
  );
}

function Char({
  c,
  i,
  total,
  progress
}: {
  c: string;
  i: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const start = i / total;
  const end = Math.min(1, start + 0.08);
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={c === " " ? "" : "inline-block"}>
      {c === " " ? " " : c}
    </motion.span>
  );
}

const CIFRAS = [
  { n: "6 sem", l: "lo que tarda en notarse el primer cambio real" },
  { n: "80%", l: "de quienes 'empiezan el lunes' nunca empiezan" },
  { n: "1", l: "decisión separa a los que sí lo lograron" }
];

export default function Consecuencias() {
  return (
    <section className="bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-10 text-xs uppercase tracking-[0.35em] text-ember">Si no actúas</p>
        <CharReveal text={TEXTO} />

        <div className="mt-20 grid gap-8 border-t border-bone/10 pt-12 md:grid-cols-3">
          {CIFRAS.map((c, i) => (
            <motion.div
              key={c.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
            >
              <p className="font-display text-5xl text-ember md:text-6xl">{c.n}</p>
              <p className="mt-3 max-w-xs text-sm text-bone/50">{c.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

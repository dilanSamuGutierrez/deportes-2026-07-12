"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * OFERTA — pricing con layout roto: card central elevada y rotada,
 * hover 3D con perspectiva en cada plan.
 */
const PLANES = [
  {
    n: "Base",
    p: "$890",
    per: "/mes",
    feats: ["Acceso a sala libre", "2 clases grupales por semana", "App de seguimiento"],
    hot: false,
    rot: "md:-rotate-2 md:translate-y-6"
  },
  {
    n: "Atleta",
    p: "$1,490",
    per: "/mes",
    feats: ["Clases ilimitadas", "Programación personalizada", "Evaluación mensual", "Acceso a eventos"],
    hot: true,
    rot: "md:rotate-1 md:-translate-y-4 md:scale-105"
  },
  {
    n: "Élite",
    p: "$2,900",
    per: "/mes",
    feats: ["Todo lo de Atleta", "4 sesiones 1:1 al mes", "Plan de nutrición", "Recovery lab"],
    hot: false,
    rot: "md:rotate-2 md:translate-y-8"
  }
];

function Card3D({ plan, i }: { plan: (typeof PLANES)[number]; i: number }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [9, -9]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 150, damping: 18 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      className={`relative border p-8 transition-colors ${plan.rot} ${
        plan.hot
          ? "z-10 border-ember bg-ember text-ink shadow-[0_30px_80px_rgba(255,77,0,0.35)]"
          : "border-bone/15 bg-steel hover:border-bone/40"
      }`}
    >
      {plan.hot && (
        <span className="absolute -top-3 left-8 bg-ink px-3 py-1 font-display text-xs uppercase tracking-widest text-ember">
          El favorito del club
        </span>
      )}
      <h3 className="font-display text-2xl uppercase">{plan.n}</h3>
      <p className="mt-4">
        <span className="font-display text-6xl">{plan.p}</span>
        <span className={plan.hot ? "text-ink/60" : "text-bone/50"}>{plan.per}</span>
      </p>
      <ul className={`mt-8 space-y-3 text-sm ${plan.hot ? "text-ink/80" : "text-bone/60"}`}>
        {plan.feats.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="font-display">→</span> {f}
          </li>
        ))}
      </ul>
      <a
        href="#cta"
        className={`mt-10 block py-3 text-center font-display uppercase tracking-widest transition ${
          plan.hot ? "bg-ink text-bone hover:bg-bone hover:text-ink" : "border border-bone/30 hover:bg-bone hover:text-ink"
        }`}
      >
        Empezar
      </a>
    </motion.article>
  );
}

export default function Planes() {
  return (
    <section id="planes" className="noise relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-ember">La oferta</p>
        <h2 className="max-w-3xl font-display text-4xl uppercase leading-[0.95] md:text-6xl">
          Primera sesión gratis. Después, tú decides hasta dónde.
        </h2>
        <p className="mt-4 max-w-xl text-bone/60">
          Sin plazos forzosos ni letras chicas. Si en 30 días no ves progreso medible, te devolvemos tu primer mes.
        </p>

        <div className="mt-20 grid gap-8 [perspective:1200px] md:grid-cols-3 md:gap-6">
          {PLANES.map((p, i) => (
            <Card3D key={p.n} plan={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

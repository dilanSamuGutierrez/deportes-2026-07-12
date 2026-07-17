"use client";
import { motion, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IMG } from "@/lib/images";

/**
 * SECCIÓN VISUAL PRINCIPAL — carrusel arrastrable de programas
 * (drag con framer-motion) + calendario de eventos + strip de coaches.
 */
const PROGRAMAS = [
  { t: "Fuerza & Halterofilia", d: "Sentadilla, peso muerto, arranque y envión con progresión de cargas.", img: IMG.prog1, tag: "L·M·V" },
  { t: "HIIT Engine", d: "45 minutos de acondicionamiento metabólico de alta intensidad.", img: IMG.prog2, tag: "Diario" },
  { t: "Running Club", d: "Series en pista y tiradas largas con plan de pace personalizado.", img: IMG.prog3, tag: "M·J·S" },
  { t: "Striking", d: "Boxeo y kickboxing técnicos: golpeo, footwork y sparring controlado.", img: IMG.prog4, tag: "M·J" },
  { t: "Mobility Lab", d: "Movilidad articular y prevención de lesiones para atletas de fuerza.", img: IMG.prog5, tag: "Dom" }
];

const EVENTOS = [
  { d: "18 JUL", t: "Open interno de halterofilia", e: "Inscripción abierta" },
  { d: "02 AGO", t: "Reto 5K del Running Club", e: "Cupo limitado" },
  { d: "23 AGO", t: "Seminario de nutrición deportiva", e: "Gratis para miembros" }
];

const COACHES = [
  { n: "Marco Íñiguez", r: "Head Coach · Halterofilia", img: IMG.coach1 },
  { n: "Dana Rivas", r: "HIIT & Conditioning", img: IMG.coach2 },
  { n: "Rui Ferreira", r: "Striking Coach", img: IMG.coach3 }
];

export default function ProgramasCarousel() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [bound, setBound] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (viewport.current && track.current) {
        setBound(Math.max(0, track.current.scrollWidth - viewport.current.offsetWidth));
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const nudge = (dir: number) => {
    const target = Math.max(-bound, Math.min(0, x.get() + dir * -420));
    animate(x, target, { type: "spring", stiffness: 120, damping: 22 });
  };

  return (
    <section id="programas" className="overflow-hidden bg-ash py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl items-end justify-between px-5 md:px-8">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-ember">Programas</p>
          <h2 className="font-display text-4xl uppercase leading-[0.95] md:text-6xl">
            Elige tu campo de batalla
          </h2>
          <p className="mt-3 text-sm text-bone/50">Arrastra para explorar →</p>
        </div>
        <div className="hidden gap-2 md:flex">
          <button onClick={() => nudge(-1)} aria-label="Anterior" className="grid h-12 w-12 place-items-center border border-bone/25 transition hover:bg-ember hover:text-ink">←</button>
          <button onClick={() => nudge(1)} aria-label="Siguiente" className="grid h-12 w-12 place-items-center border border-bone/25 transition hover:bg-ember hover:text-ink">→</button>
        </div>
      </div>

      {/* Carrusel drag */}
      <div ref={viewport} className="mt-12 cursor-grab active:cursor-grabbing">
        <motion.div
          ref={track}
          drag="x"
          style={{ x }}
          dragConstraints={{ left: -bound, right: 0 }}
          dragElastic={0.06}
          className="flex w-max gap-5 px-5 md:px-8"
        >
          {PROGRAMAS.map((p, i) => (
            <motion.article
              key={p.t}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative h-[440px] w-[300px] shrink-0 overflow-hidden border border-bone/10 md:h-[500px] md:w-[380px]"
            >
              <Image
                src={p.img}
                alt={p.t}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="380px"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <span className="absolute right-4 top-4 bg-ember px-3 py-1 font-display text-xs uppercase tracking-widest text-ink">
                {p.tag}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl uppercase md:text-3xl">{p.t}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm text-bone/70 transition-all duration-500 group-hover:max-h-24">
                  {p.d}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Eventos */}
      <div className="mx-auto mt-20 grid max-w-7xl gap-10 px-5 md:grid-cols-[1fr_1fr] md:px-8">
        <div>
          <h3 className="mb-6 font-display text-xl uppercase tracking-widest text-bone/70">Próximos eventos</h3>
          <ul className="divide-y divide-bone/10 border-y border-bone/10">
            {EVENTOS.map((ev) => (
              <li key={ev.t} className="group flex items-center gap-6 py-5 transition hover:bg-bone/5">
                <span className="w-20 shrink-0 font-display text-2xl text-ember">{ev.d}</span>
                <div>
                  <p className="font-medium">{ev.t}</p>
                  <p className="text-xs uppercase tracking-widest text-bone/40">{ev.e}</p>
                </div>
                <span className="ml-auto translate-x-0 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">→</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-6 font-display text-xl uppercase tracking-widest text-bone/70">Tus coaches</h3>
          <div className="grid grid-cols-3 gap-4">
            {COACHES.map((c) => (
              <figure key={c.n} className="group">
                <div className="relative aspect-[3/4] overflow-hidden border border-bone/10">
                  <Image src={c.img} alt={c.n} fill className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" sizes="200px" />
                </div>
                <figcaption className="mt-3">
                  <p className="text-sm font-bold">{c.n}</p>
                  <p className="text-xs text-bone/50">{c.r}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

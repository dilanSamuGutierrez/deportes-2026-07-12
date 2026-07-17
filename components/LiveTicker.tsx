"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * VALIDACIÓN 1 — patrón 7: ticker "en vivo" de actividad del club
 * + marquee de marcas con tipografías distintas (patrón Halo).
 */
const FEED = [
  { t: "hace 2 min", e: "Andrea R. completó su WOD de fuerza", z: "Sala 2" },
  { t: "hace 5 min", e: "17 atletas entrenando ahora mismo", z: "En vivo" },
  { t: "hace 9 min", e: "Luis M. batió su PR de peso muerto: 180 kg", z: "Sala 1" },
  { t: "hace 12 min", e: "Clase de HIIT 19:00 — quedan 3 lugares", z: "Reservas" },
  { t: "hace 18 min", e: "Karla T. cumplió 100 sesiones en FORJA", z: "Hitos" },
  { t: "hace 25 min", e: "Nuevo bloque de halterofilia publicado", z: "Programación" }
];

const BRANDS = [
  { name: "ROGUE", cls: "font-display tracking-widest" },
  { name: "Eleiko", cls: "font-serif italic" },
  { name: "CONCEPT2", cls: "font-mono tracking-tight" },
  { name: "Assault", cls: "font-sans font-black uppercase" },
  { name: "REP·MX", cls: "font-display tracking-[0.3em]" },
  { name: "HyperIce", cls: "font-sans font-light tracking-widest uppercase" }
];

export default function LiveTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % FEED.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative border-y border-bone/10 bg-ash">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-3 w-3 rounded-full bg-ember animate-pulse-dot" />
          <h2 className="font-display text-sm uppercase tracking-[0.35em] text-bone/70">
            El club, ahora mismo
          </h2>
        </div>

        {/* Ticker en vivo */}
        <div className="relative h-40 overflow-hidden border-l-2 border-ember pl-6 md:h-32">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-center gap-2"
            >
              <span className="text-xs uppercase tracking-widest text-ember">
                {FEED[i].z} · {FEED[i].t}
              </span>
              <p className="max-w-3xl font-display text-2xl uppercase leading-tight text-bone md:text-4xl">
                {FEED[i].e}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex gap-1.5">
          {FEED.map((_, k) => (
            <button
              key={k}
              aria-label={`Ver evento ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-1 flex-1 transition-colors ${k === i ? "bg-ember" : "bg-bone/15"}`}
            />
          ))}
        </div>
      </div>

      {/* Marquee de marcas, cada una con tipografía distinta */}
      <div className="overflow-hidden border-t border-bone/10 py-6">
        <div className="flex w-max animate-marquee gap-16 pr-16">
          {[...BRANDS, ...BRANDS].map((b, k) => (
            <span key={k} className={`text-2xl text-bone/40 transition hover:text-bone ${b.cls}`}>
              {b.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

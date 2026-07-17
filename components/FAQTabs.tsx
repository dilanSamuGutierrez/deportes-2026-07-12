"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * FAQ — tabs por categoría (rotación: el run anterior usó acordeón).
 */
const TABS = [
  {
    tab: "Empezar",
    qas: [
      {
        q: "¿Necesito experiencia previa?",
        a: "No. El 60% de nuestros miembros nunca había tocado una barra. Tu primera semana es de adaptación técnica con cargas ligeras."
      },
      {
        q: "¿Cómo funciona la sesión gratis?",
        a: "Agendas por WhatsApp o el formulario, llegas 15 minutos antes, hacemos una mini evaluación y entrenas una clase completa con el grupo."
      },
      {
        q: "¿Qué debo llevar?",
        a: "Tenis con suela firme, ropa cómoda y agua. Nosotros ponemos el resto del equipo."
      }
    ]
  },
  {
    tab: "Entrenamiento",
    qas: [
      {
        q: "¿Cuántas veces por semana debería entrenar?",
        a: "Recomendamos 3-4 sesiones. La programación está diseñada en bloques que asumen esa frecuencia, pero tu coach la ajusta a tu realidad."
      },
      {
        q: "¿Y si tengo una lesión?",
        a: "Cada clase tiene escalas por movimiento. En tu evaluación inicial registramos historial de lesiones y adaptamos cargas y rangos."
      },
      {
        q: "¿Miden el progreso de verdad?",
        a: "Sí: PRs, tiempos de benchmark y composición corporal cada 6 semanas, todo en tu perfil de la app."
      }
    ]
  },
  {
    tab: "Membresía",
    qas: [
      {
        q: "¿Hay plazos forzosos?",
        a: "No. Todos los planes son mes a mes. Puedes pausar hasta 30 días al año sin costo."
      },
      {
        q: "¿Qué pasa si no veo resultados?",
        a: "Si en tus primeros 30 días no hay progreso medible y asististe al menos 12 sesiones, te devolvemos el mes completo."
      },
      {
        q: "¿Puedo cambiar de plan?",
        a: "Cuando quieras, desde la app. El cambio aplica en tu siguiente ciclo de facturación."
      }
    ]
  }
];

export default function FAQTabs() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="border-t border-bone/10 bg-ash py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-ember">Preguntas frecuentes</p>
        <h2 className="font-display text-4xl uppercase leading-none md:text-6xl">Dudas antes de entrar</h2>

        <div className="mt-12 flex flex-wrap gap-2">
          {TABS.map((t, i) => (
            <button
              key={t.tab}
              onClick={() => setActive(i)}
              className={`px-6 py-3 font-display text-sm uppercase tracking-widest transition ${
                active === i ? "bg-ember text-ink" : "border border-bone/20 text-bone/60 hover:border-bone/50 hover:text-bone"
              }`}
            >
              {t.tab}
            </button>
          ))}
        </div>

        <div className="mt-8 min-h-[340px] border border-bone/10 bg-ink p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.dl
              key={active}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {TABS[active].qas.map((qa) => (
                <div key={qa.q}>
                  <dt className="font-display text-xl uppercase text-bone">{qa.q}</dt>
                  <dd className="mt-2 max-w-2xl text-bone/60">{qa.a}</dd>
                </div>
              ))}
            </motion.dl>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

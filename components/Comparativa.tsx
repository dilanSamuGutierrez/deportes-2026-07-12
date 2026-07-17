"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG } from "@/lib/images";

/**
 * PROBLEMA — comparativa lado a lado con divisor central:
 * "el gym promedio" vs "FORJA". El panel derecho se revela con
 * clip-path via GSAP ScrollTrigger.
 */
const AVG = [
  "Rutinas genéricas impresas hace 5 años",
  "Nadie corrige tu técnica",
  "Progreso que nunca se mide",
  "Motivación que dura dos semanas"
];
const FORJA = [
  "Programación periodizada para ti",
  "Coach en sala en cada sesión",
  "Métricas y PRs registrados semana a semana",
  "Una comunidad que no te deja soltar"
];

export default function Comparativa() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel.current,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            end: "top 15%",
            scrub: 0.6
          }
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-ember">El problema</p>
        <h2 className="mb-14 max-w-4xl font-display text-4xl uppercase leading-[0.95] md:text-7xl">
          Llevas meses pagando un gym que no te está <span className="text-stroke-ember">cambiando</span>
        </h2>

        <div className="relative grid gap-px overflow-hidden border border-bone/10 bg-bone/10 md:grid-cols-2">
          {/* Lado A: gym promedio */}
          <div className="relative bg-ash p-8 md:p-12">
            <div className="absolute inset-0 opacity-20 grayscale">
              <Image src={IMG.problema} alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
            </div>
            <div className="relative">
              <h3 className="mb-8 font-display text-2xl uppercase text-bone/50">El gym promedio</h3>
              <ul className="space-y-5">
                {AVG.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-bone/50">
                    <span className="mt-1 font-display text-ember/60">✕</span>
                    <span className="line-through decoration-bone/30">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lado B: FORJA — revelado con clip-path */}
          <div ref={panel} className="relative bg-ember p-8 md:p-12" style={{ clipPath: "inset(0 100% 0 0)" }}>
            <h3 className="mb-8 font-display text-2xl uppercase text-ink">FORJA</h3>
            <ul className="space-y-5">
              {FORJA.map((t) => (
                <li key={t} className="flex items-start gap-3 font-medium text-ink">
                  <span className="mt-1 font-display">→</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-10 border-t border-ink/20 pt-6 text-sm uppercase tracking-widest text-ink/70">
              La diferencia no es el equipo. Es el sistema.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

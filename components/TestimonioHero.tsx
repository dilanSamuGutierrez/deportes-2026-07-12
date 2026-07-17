"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { IMG } from "@/lib/images";

/**
 * VALIDACIÓN 2 — patrón 4: testimonio hero. Una sola persona,
 * foto enorme con parallax y quote gigante tipográfico.
 */
export default function TestimonioHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const yQuote = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ash">
      <div className="mx-auto grid max-w-7xl md:grid-cols-[1fr_1.2fr]">
        <div className="relative h-[420px] overflow-hidden md:h-[720px]">
          <motion.div style={{ y: yImg }} className="absolute -inset-y-16 inset-x-0">
            <Image
              src={IMG.testimonio}
              alt="Sofía Delgado, miembro de FORJA desde 2023"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 45vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ash md:bg-gradient-to-r" />
        </div>

        <motion.figure style={{ y: yQuote }} className="flex flex-col justify-center px-5 py-16 md:px-14">
          <span className="font-display text-8xl leading-none text-ember">“</span>
          <blockquote className="font-display text-3xl uppercase leading-[1.05] md:text-5xl">
            Llegué sin poder hacer una dominada. Catorce meses después competí en mi primer open.
            Nadie me vendió magia: me enseñaron a entrenar.
          </blockquote>
          <figcaption className="mt-8">
            <p className="font-bold">Sofía Delgado</p>
            <p className="text-sm text-bone/50">Miembro desde 2023 · −18 kg · 1er lugar Open Interno 2025</p>
          </figcaption>
          <div className="mt-6 flex gap-1 text-ember" aria-label="5 de 5 estrellas">
            {"★★★★★".split("").map((s, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08, type: "spring", stiffness: 300, damping: 15 }}
              >
                {s}
              </motion.span>
            ))}
          </div>
        </motion.figure>
      </div>
    </section>
  );
}

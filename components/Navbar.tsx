"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { label: "Método", href: "#metodo" },
  { label: "Programas", href: "#programas" },
  { label: "Planes", href: "#planes" },
  { label: "FAQ", href: "#faq" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-[70] px-3 md:top-5 md:px-6">
      {/* Tres pills flotantes estilo securify */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <a
          href="#top"
          className="flex items-center gap-2 rounded-full bg-neutral-900/90 px-5 py-3 backdrop-blur-md"
        >
          <span className="h-2.5 w-2.5 bg-ember" />
          <span className="font-display text-sm uppercase tracking-widest">Forja</span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full bg-neutral-900/90 px-2 py-1.5 backdrop-blur-md md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-1.5 text-sm text-bone/70 transition hover:bg-white/10 hover:text-bone"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#cta"
            className="hidden rounded-full bg-bone px-5 py-3 text-sm font-bold uppercase tracking-wide text-ink transition hover:bg-ember hover:text-bone md:block"
          >
            Sesión gratis
          </a>
          <button
            aria-label="Abrir menú"
            onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center rounded-full bg-neutral-900/90 backdrop-blur-md md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-full bg-bone transition ${open ? "top-1/2 rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-full bg-bone transition ${open ? "bottom-1/2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-3xl bg-neutral-900/95 p-3 backdrop-blur-md md:hidden"
          >
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-display text-2xl uppercase text-bone/90"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-2xl bg-ember px-4 py-3 text-center font-display text-2xl uppercase text-ink"
            >
              Sesión gratis
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          aria-label="Volver arriba"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ y: -4 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 left-5 z-[75] grid h-12 w-12 place-items-center border border-bone/30 bg-ink/80 backdrop-blur-md"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-bone" fill="none" strokeWidth="2" aria-hidden>
            <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="square" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

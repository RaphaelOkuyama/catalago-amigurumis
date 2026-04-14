"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";

const HeroCanvas = dynamic(() => import("@/components/hero-canvas"), {
  ssr: false,
  loading: () => null,
});

type AcrosticLine = {
  letter: string;
  complement: string;
};

const ACROSTIC: AcrosticLine[] = [
  { letter: "S", complement: "ingular" },
  { letter: "A", complement: "rtesanal" },
  { letter: "E", complement: "scultura" },
  { letter: "K", complement: "awaii" },
  { letter: "O", complement: "bra-prima" },
];

export function HeroSection() {
  return (
    <section id="inicio" className="bg-background grid grid-cols-1 lg:grid-cols-[1fr_2fr] h-[100dvh] w-full">

      {/* ── Coluna esquerda: copy monumental ── */}
      <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 pt-20 pb-10 lg:py-0">

        <h1 aria-label="Saeko: Singular, Artesanal, Escultura, Kawaii, Obra-prima.">
          {ACROSTIC.map(({ letter, complement }, i) => (
            <div
              key={letter}
              className="overflow-hidden"
              style={{ lineHeight: 0.88 }}
            >
              <motion.span
                className="block font-display uppercase text-sakura text-[7vw] md:text-[5.5vw] whitespace-nowrap"
                initial={{ y: "108%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 1.0,
                  ease: [0.16, 1, 0.3, 1] as const,
                  delay: 0.2 + i * 0.1,
                }}
              >
                {letter}
                <span className="text-foreground">{complement}</span>
              </motion.span>
            </div>
          ))}
        </h1>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1] as const,
            delay: 0.72,
          }}
          className="mt-8"
        >
          <MagneticButton>
            {/*
             * Âncora nativa: o Lenis intercepta cliques em <a href="#...">
             * e faz o scroll suave. Next.js <Link> usa o router para hash
             * routes e não dispara o evento nativo que o Lenis escuta.
             */}
            <a
              href="#galeria"
              className="group inline-flex items-center gap-3 rounded-full border border-foreground bg-foreground text-background px-7 py-3.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-300 hover:bg-transparent hover:text-foreground hover:-translate-y-0.5"
            >
              Ver Produtos
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      {/* ── Coluna direita: palco 3D ──
       *  Mobile: visível com altura mínima garantida (min-h-[50vh]).
       *  Desktop: sticky, ocupa 100% da viewport height.
       */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="min-h-[50vh] w-full lg:sticky lg:top-0 lg:h-dvh pointer-events-none md:pointer-events-auto touch-pan-y md:touch-auto"
      >
        <HeroCanvas />
      </motion.div>

    </section>
  );
}

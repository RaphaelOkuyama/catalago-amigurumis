"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "5511972169860";

const customOrderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Gostaria de solicitar uma encomenda personalizada. Pode me ajudar?"
)}`;

export function CustomOrdersSection() {
  return (
    <section
      id="encomendas"
      className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-sakura/10"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        >
          {/* Eyebrow label */}
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-muted-foreground mb-8">
            ENCOMENDAS PERSONALIZADAS
          </p>

          {/* Main headline */}
          <h2
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-[0.95] tracking-tight mb-8"
          >
            NÃO PERCA
            <br />O FIO DA MEADA.
          </h2>

          {/* Divider */}
          <div className="w-12 h-px bg-border mx-auto mb-8" />

          {/* Body copy */}
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto mb-12 font-sans">
            Tem uma ideia específica ou um personagem que não está no nosso
            catálogo? Não fique enrolado. Puxe o fio dessa conversa no WhatsApp
            e vamos tricotar um projeto exclusivo para você.
          </p>

          {/* CTA */}
          <motion.a
            href={customOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Solicitar orçamento de encomenda personalizada no WhatsApp"
            className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.15em] hover:bg-foreground/85 transition-colors duration-200"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle size={16} />
            DESENROLAR MINHA IDEIA
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

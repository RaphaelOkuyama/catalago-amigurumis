"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Scissors, Star, Heart, Package } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type BrandHighlight = {
  icon: LucideIcon;
  label: string;
};

const BRAND_HIGHLIGHTS: BrandHighlight[] = [
  { icon: Scissors, label: "100% feito à mão" },
  { icon: Star,     label: "Fios de alta qualidade" },
  { icon: Heart,    label: "Peças únicas e exclusivas" },
  { icon: Package,  label: "Encomendas personalizadas" },
];

export function AboutSection() {
  return (
    <section id="sobre" className="py-28 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Bloco de texto */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] as const }}
            className="flex flex-col gap-6"
          >
            <h2
              className="font-bold text-foreground leading-tight"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
            >
              Feito com Amor, Ponto a Ponto
            </h2>

            <p
              className="text-muted-foreground leading-relaxed"
              style={{ fontSize: "clamp(1rem, 2vw, 1.1rem)" }}
            >
              A Saeko Artes nasceu da paixão pelo crochê artesanal e do desejo
              de criar peças únicas e com personalidade. Cada amigurumi é feito
              100% à mão, do começo ao fim, com cuidado em cada detalhe.
            </p>

            <p
              className="text-muted-foreground leading-relaxed"
              style={{ fontSize: "clamp(1rem, 2vw, 1.1rem)" }}
            >
              Usamos fios de alta qualidade, escolhidos para garantir maciez,
              durabilidade e cores que ficam bonitas com o tempo. O resultado
              são peças exclusivas, cheias de carinho e acabamento impecável.
            </p>

            <p
              className="text-muted-foreground leading-relaxed"
              style={{ fontSize: "clamp(1rem, 2vw, 1.1rem)" }}
            >
              Seja para dar de presente, decorar um cantinho da casa ou
              colecionar personagens, cada encomenda recebe atenção especial
              do início ao fim. Para nós, cada peça é muito mais do que crochê:
              é arte feita com cuidado e carinho.
            </p>

            {/* Destaques com ícones */}
            <ul className="grid grid-cols-2 gap-3 mt-2">
              {BRAND_HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 text-sm font-medium text-foreground bg-background/60 rounded-2xl px-4 py-3 border border-border/50 backdrop-blur-sm"
                >
                  <Icon size={15} className="text-primary shrink-0" />
                  {label}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Imagem do logo — mix-blend-multiply funde o fundo branco com a seção */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
            className="relative aspect-square w-full max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden ring-1 ring-border/40"
          >
            <Image
              src="/logo/logo-com-escrita.png"
              alt="Logo da Saeko Artes — amigurumis artesanais feitos com amor e crochê"
              fill
              sizes="(max-width: 768px) calc(100vw - 48px), (max-width: 1024px) 50vw, 40vw"
              className="object-contain p-10 mix-blend-multiply"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

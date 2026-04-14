"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Award, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/magnetic-button";
import { useCartStore } from "@/lib/cart-store";
import type { AmigurumiProduct } from "@/types/product";

interface ProductPageClientProps {
  product: AmigurumiProduct;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const, delay },
  }),
};

export function ProductPageClient({ product }: ProductPageClientProps) {
  const [qty, setQty] = useState(1);
  const { addItem, openCart } = useCartStore();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  function handleAddToCart() {
    addItem(product, qty);
    openCart();
  }

  return (
    <main className="min-h-screen bg-background pt-28 md:pt-32">
      {/* Back nav */}
      <nav className="px-6 sm:px-10 lg:px-16">
        <Link
          href="/#galeria"
          className="relative z-10 group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          <ArrowLeft
            size={15}
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          Todos os produtos
        </Link>
      </nav>

      {/* Split-screen layout */}
      <div className="px-6 sm:px-10 lg:px-16 pt-10 pb-24 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

          {/* ── Left: sticky image ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:sticky lg:top-24"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-zinc-50">
              <Image
                src={product.imageUrl}
                alt={`Amigurumi ${product.name} feito à mão pela Saeko Artes`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-8"
              />
            </div>
          </motion.div>

          {/* ── Right: content ── */}
          <div className="flex flex-col gap-8">

            {/* Eyebrow */}
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-xs font-semibold tracking-[0.4em] uppercase text-muted-foreground"
            >
              Amigurumi Artesanal
            </motion.p>

            {/* Title */}
            <motion.h1
              custom={0.08}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-black uppercase leading-[0.85] tracking-tighter text-foreground"
              style={{ fontSize: "clamp(3.5rem, 8vw, 6rem)" }}
            >
              {product.name}
            </motion.h1>

            {/* Price + badges */}
            <motion.div
              custom={0.16}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-3"
            >
              <span
                className="font-bold text-foreground"
                style={{ fontSize: "clamp(1.6rem, 3vw, 2rem)" }}
              >
                {product.price}
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {product.size && (
                  <span className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground tracking-wide">
                    {product.size}
                  </span>
                )}
                <span className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground tracking-wide">
                  Frete a combinar
                </span>
              </div>
              {product.size && (
                <p className="text-[11px] text-muted-foreground leading-snug">
                  Todas as medidas são aproximadas, podendo haver pequena margem
                  de variação por ser uma peça artesanal.
                </p>
              )}
            </motion.div>

            {/* Quantity counter */}
            <motion.div
              custom={0.24}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-2"
            >
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-muted-foreground">
                Quantidade
              </span>
              <div className="inline-flex items-center rounded-full border border-border overflow-hidden w-fit">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty === 1}
                  aria-label="Diminuir quantidade"
                  className="flex items-center justify-center w-11 h-11 text-foreground hover:bg-muted/60 transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Minus size={14} />
                </motion.button>
                <span className="w-12 text-center text-sm font-semibold tabular-nums select-none">
                  {qty}
                </span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Aumentar quantidade"
                  className="flex items-center justify-center w-11 h-11 text-foreground hover:bg-muted/60 transition-colors duration-150"
                >
                  <Plus size={14} />
                </motion.button>
              </div>
            </motion.div>

            {/* Add to cart CTA */}
            <motion.div
              custom={0.32}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              <MagneticButton className="w-full">
                <Button
                  onClick={handleAddToCart}
                  className="w-full h-16 rounded-full bg-foreground text-background hover:bg-foreground/90 text-base font-semibold px-8 justify-between group transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <ShoppingBag size={20} />
                    Adicionar à Sacola
                  </span>
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Divider */}
            <motion.div
              custom={0.38}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="border-t border-border"
            />

            {/* Description */}
            <motion.div
              custom={0.44}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-3"
            >
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-muted-foreground">
                Sobre a Peça
              </span>
              <p
                className="text-muted-foreground leading-relaxed"
                style={{ fontSize: "clamp(0.95rem, 2vw, 1.1rem)" }}
              >
                {product.description}
              </p>
            </motion.div>

            {/* Specs grid */}
            <motion.div
              custom={0.5}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 gap-4"
            >
              <div className="rounded-2xl border border-border bg-muted/30 p-5 flex flex-col gap-2">
                <span className="text-[0.65rem] font-bold tracking-[0.3em] uppercase text-muted-foreground">
                  Materiais
                </span>
                <ul className="flex flex-col gap-1">
                  {["Fio antialérgico", "Olhos de segurança", "Enchimento premium"].map((item) => (
                    <li key={item} className="text-sm text-foreground font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-muted/30 p-5 flex flex-col gap-2">
                <span className="text-[0.65rem] font-bold tracking-[0.3em] uppercase text-muted-foreground">
                  Acabamento
                </span>
                <ul className="flex flex-col gap-1">
                  {["100% feito à mão", "Pontos reforçados", "Costura dupla"].map((item) => (
                    <li key={item} className="text-sm text-foreground font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Certificate badge */}
            <motion.div
              custom={0.56}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-3 rounded-2xl border border-border bg-muted/30 px-5 py-4"
            >
              <Award size={22} className="text-primary shrink-0" />
              <p className="text-sm text-muted-foreground leading-snug">
                <span className="font-semibold text-foreground">Peça artesanal certificada.</span>{" "}
                Cada amigurumi é único, feito com amor e atenção em cada ponto pela Saeko Artes.
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </main>
  );
}

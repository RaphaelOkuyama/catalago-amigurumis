"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";

export function ProductVitrine() {
  return (
    <section id="galeria" className="py-24 sm:py-28 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="mx-auto max-w-6xl">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          className="mb-16 sm:mb-20 border-b border-border pb-6"
        >
          <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-12">
            PRODUTOS
          </h2>
        </motion.div>

        {/* 3-column grid on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1] as const,
                delay: (i % 3) * 0.08,
              }}
            >
              <Link
                href={`/produto/${product.slug}`}
                className="group block"
                aria-label={`Ver detalhes: ${product.name}`}
              >
                <article>
                  {/* Image container — studio infinite background */}
                  <div className="aspect-square bg-zinc-50 rounded-[2rem] overflow-hidden relative">
                    <Image
                      src={product.imageUrl}
                      alt={`Amigurumi ${product.name} feito à mão pela Saeko Artes`}
                      fill
                      priority={i < 6}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain p-8 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Product info */}
                  <div className="mt-8">
                    <h3 className="text-3xl font-black uppercase tracking-tighter text-foreground leading-none">
                      {product.name}
                    </h3>
                    <p className="text-lg font-medium text-muted-foreground mt-2">
                      {product.price}
                    </p>
                    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground mt-4 group-hover:text-foreground transition-colors duration-200">
                      Ver Detalhes
                      <ArrowRight size={11} />
                    </p>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function ProductGallery() {
  return (
    <section id="galeria" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho da seção */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          className="text-center mb-14"
        >
          <h2
            className="font-bold text-foreground mb-4"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
          >
            Nossa Galeria
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed"
            style={{ fontSize: "clamp(1rem, 2vw, 1.125rem)" }}
          >
            Cada peça é única e feita com muito amor. Escolha o seu favorito e
            entre em contato para encomendar.
          </p>
        </motion.div>

        {/* Grid com animação staggered */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={cardVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

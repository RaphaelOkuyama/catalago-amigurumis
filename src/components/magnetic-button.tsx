"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className,
  strength = 0.3,
}: MagneticButtonProps) {
  /*
   * O ref fica no wrapper EXTERNO (não animado).
   * getBoundingClientRect() sempre retorna a posição original,
   * independente de onde o botão interno se moveu.
   * Antes: ref estava no motion.div → posição deslocada → loop de fuga.
   */
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    setPosition({
      x: (e.clientX - (left + width / 2)) * strength,
      y: (e.clientY - (top + height / 2)) * strength,
    });
  }

  function handleMouseLeave() {
    setPosition({ x: 0, y: 0 });
  }

  return (
    /*
     * Wrapper estático — mede posição correta.
     * DEVE ser inline-block: se ficar block (full-width), width =
     * largura do container e o "centro" calculado fica longe do botão
     * visual, fazendo-o repelir em vez de atrair.
     */
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ display: "inline-block" }}
      className={className}
    >
      {/* Elemento interno — recebe o deslocamento magnético */}
      <motion.div
        animate={position}
        transition={{ type: "spring", stiffness: 200, damping: 18, mass: 0.1 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

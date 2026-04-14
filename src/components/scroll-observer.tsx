"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Componente invisível que reseta qualquer trava de scroll/overflow
 * deixada por modais, drawers ou outros portais ao mudar de rota.
 */
export function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    document.body.style.pointerEvents = "";
    document.body.style.position = "";
    // Só reseta ao topo se não houver âncora na URL.
    if (!window.location.hash) {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 0);
    }
  }, [pathname]);

  return null;
}

"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

function LenisRouteReset() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;

    const hash = window.location.hash; // ex: "#sobre" ou ""

    // Força o Lenis a medir a altura real da página após a montagem do novo conteúdo.
    lenis.resize();

    if (hash) {
      // Tem âncora: vai ao topo imediatamente e depois desce até a seção.
      lenis.scrollTo(0, { immediate: true });
      setTimeout(() => {
        lenis.resize();
        lenis.scrollTo(hash, { duration: 1.2 });
      }, 100);
    } else {
      // Sem âncora: reset limpo ao topo.
      lenis.scrollTo(0, { immediate: true });
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 10);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.4, smoothWheel: true }}>
      <LenisRouteReset />
      {children}
    </ReactLenis>
  );
}

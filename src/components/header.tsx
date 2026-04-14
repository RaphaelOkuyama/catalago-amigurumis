"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingBag, X, AlignJustify } from "lucide-react";
import { useLenis } from "lenis/react";
import { useCartStore } from "@/lib/cart-store";

type NavLink = {
  label: string;
  href: string;
};

const NAV_LINKS: NavLink[] = [
  { label: "INÍCIO",   href: "/" },
  { label: "PRODUTOS", href: "/#galeria" },
  { label: "SOBRE",    href: "/#sobre" },
];

/* Mapeamento section id → href do nav */
const SECTION_MAP: Record<string, string> = {
  inicio: "/",
  galeria: "/#galeria",
  sobre: "/#sobre",
};

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("/");
  const { items, openCart, closeCart } = useCartStore();
  const pathname = usePathname();
  const lenis = useLenis();

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  /* Limpa travas residuais de scroll ao mudar de rota */
  useEffect(() => {
    document.body.style.overflow = "";
    document.body.style.pointerEvents = "";
    closeCart();
    setIsMenuOpen(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  /* Detecta scroll para fundo do header e para marcar Início como ativo */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      // Ao topo da página, garante que o indicador ativo volte para Início.
      if (window.scrollY < 80) setActiveHref("/");
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Detecta qual seção está centrada na viewport */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(SECTION_MAP[entry.target.id] ?? "/");
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    Object.keys(SECTION_MAP).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-[100] transition-colors duration-300 ${
        isScrolled
          ? "bg-white shadow-sm"
          : "bg-transparent"
      }`}
    >

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex h-16 items-center justify-between">

          {/* Símbolo da logo — fundo 100% transparente */}
          <Link
            href="/"
            aria-label="Saeko Artes — página inicial"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                lenis?.scrollTo(0);
              }
            }}
          >
            <Image
              src="/logo/logo-sem-escrita.png"
              alt="Saeko Artes — símbolo do gatinho Maneki-neko de crochê"
              width={44}
              height={44}
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop center nav */}
          <nav
            className="hidden md:flex items-center gap-10"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => {
              const isActive = link.href === activeHref;
              const hash = link.href.includes("#")
                ? link.href.substring(link.href.indexOf("#"))
                : null;

              function handleNavClick(e: React.MouseEvent) {
                // Link para o topo (INÍCIO)
                if (link.href === "/") {
                  if (pathname === "/") {
                    e.preventDefault();
                    lenis?.scrollTo(0);
                  }
                  return;
                }
                if (!hash) return;
                // Na home: Lenis desce diretamente, sem navegação do router.
                if (pathname === "/") {
                  e.preventDefault();
                  lenis?.scrollTo(hash);
                }
                // Em outra página: deixa o Link navegar para /#{hash},
                // o SmoothScrollProvider cuida do scroll após a montagem.
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`relative text-[11px] font-bold uppercase tracking-widest transition-colors duration-200 py-1 ${
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 right-0 h-px bg-foreground"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right area */}
          <div className="flex items-center gap-3">
            {/* Cart — desktop */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir sacola${itemCount > 0 ? ` — ${itemCount} ${itemCount === 1 ? "item" : "itens"}` : ""}`}
              className="hidden md:flex relative items-center justify-center text-foreground hover:opacity-50 transition-opacity duration-200"
            >
              <ShoppingBag size={17} strokeWidth={1.75} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[16px] h-4 flex items-center justify-center rounded-full bg-foreground text-background text-[9px] font-black px-1 tabular-nums leading-none">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Cart — mobile */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir sacola${itemCount > 0 ? ` — ${itemCount} ${itemCount === 1 ? "item" : "itens"}` : ""}`}
              className="md:hidden relative flex items-center justify-center text-foreground mr-1"
            >
              <ShoppingBag size={17} strokeWidth={1.75} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[16px] h-4 flex items-center justify-center rounded-full bg-foreground text-background text-[9px] font-black px-1 tabular-nums leading-none">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
              className="md:hidden flex items-center justify-center text-foreground"
            >
              {isMenuOpen ? (
                <X size={18} strokeWidth={1.75} />
              ) : (
                <AlignJustify size={18} strokeWidth={1.75} />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile nav */}
      {isMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="md:hidden bg-background border-t border-border"
          aria-label="Navegação mobile"
        >
          <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-5">
            {NAV_LINKS.map((link) => {
              const hash = link.href.includes("#")
                ? link.href.substring(link.href.indexOf("#"))
                : null;

              function handleMobileNavClick(e: React.MouseEvent) {
                setIsMenuOpen(false);
                if (link.href === "/") {
                  if (pathname === "/") {
                    e.preventDefault();
                    lenis?.scrollTo(0);
                  }
                  return;
                }
                if (!hash) return;
                if (pathname === "/") {
                  e.preventDefault();
                  lenis?.scrollTo(hash);
                }
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={handleMobileNavClick}
                  className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </motion.nav>
      )}
    </header>
  );
}

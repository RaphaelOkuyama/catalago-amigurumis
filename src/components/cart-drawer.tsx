"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Minus, Plus, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  useCartStore,
  parsePrice,
  formatCurrency,
} from "@/lib/cart-store";
import type { CartItem } from "@/lib/cart-store";
import { ShippingSimulator } from "@/components/shipping-simulator";

const WHATSAPP_NUMBER = "5511972169860";

function buildWhatsAppUrl(
  items: CartItem[],
  subtotal: number,
  shippingCost: number,
  shippingCep: string
): string {
  const lines = items
    .map((item) => `${item.quantity}x ${item.product.name} (${item.product.price})`)
    .join(", ");

  const cepInfo = shippingCep ? ` Meu CEP é ${shippingCep}.` : "";
  const freteInfo =
    shippingCost > 0
      ? ` Frete estimado: ${formatCurrency(shippingCost)}.`
      : "";
  const grandTotal = subtotal + shippingCost;

  const message =
    `Olá! Vi o site e quero encomendar: ${lines}.` +
    ` Subtotal: ${formatCurrency(subtotal)}.` +
    freteInfo +
    cepInfo +
    ` Total: ${formatCurrency(grandTotal)}.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    shippingCost,
    shippingCep,
  } = useCartStore();

  /* Trava de scroll no body enquanto o carrinho está aberto */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [isOpen]);

  const subtotal = items.reduce(
    (sum, item) => sum + parsePrice(item.product.price) * item.quantity,
    0
  );
  const grandTotal = subtotal + shippingCost;

  function handleCheckout() {
    if (items.length === 0) return;
    window.open(
      buildWhatsAppUrl(items, subtotal, shippingCost, shippingCep),
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        className="w-[95vw] sm:max-w-md lg:max-w-2xl h-dvh flex flex-col p-0 bg-background border-l border-border [&>button]:hidden"
      >
        {/* Header */}
        <SheetHeader className="px-6 sm:px-8 pt-12 pb-6 border-b border-border shrink-0">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-[11px] font-black uppercase tracking-widest text-foreground">
              Sua Sacola
            </SheetTitle>
            <button
              type="button"
              onClick={closeCart}
              aria-label="Fechar sacola"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          </div>
        </SheetHeader>

        {/* Scrollable body — apenas a lista de itens */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-3 text-center py-20">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Sacola vazia
              </p>
              <p className="text-sm text-muted-foreground">
                Adicione peças para montar seu pedido.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col divide-y divide-border">
              {items.map((item) => (
                <li key={item.product.id} className="py-5 flex gap-4">
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 rounded-xl bg-zinc-50 overflow-hidden shrink-0">
                    <Image
                      src={item.product.imageUrl}
                      alt={`Miniatura de ${item.product.name}`}
                      fill
                      sizes="80px"
                      className="object-contain p-2"
                    />
                  </div>

                  {/* Info + controls */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-tight text-foreground leading-none truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {item.product.price} / un.
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity pill */}
                      <div className="inline-flex items-center rounded-full border border-border overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          aria-label="Diminuir quantidade"
                          className="flex items-center justify-center w-8 h-8 text-foreground hover:bg-muted/60 transition-colors duration-150"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-8 text-center text-xs font-bold tabular-nums select-none">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          aria-label="Aumentar quantidade"
                          className="flex items-center justify-center w-8 h-8 text-foreground hover:bg-muted/60 transition-colors duration-150"
                        >
                          <Plus size={11} />
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => removeItem(item.product.id)}
                        className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors duration-200"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer fixo — calculador + resumo + CTA */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-border">

            {/* Calculador de frete — fixo imediatamente acima do subtotal */}
            <div className="px-6 sm:px-8 pt-5 pb-4 border-b border-border">
              <ShippingSimulator />
            </div>

            {/* Resumo financeiro */}
            <div className="px-6 sm:px-8 pt-4 pb-6 flex flex-col gap-3">

              {/* Subtotal */}
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Subtotal
                </span>
                <span className="text-sm font-semibold text-foreground tabular-nums">
                  {formatCurrency(subtotal)}
                </span>
              </div>

              {/* Frete + aviso */}
              <div className="flex flex-col gap-1">
                <div className="flex items-baseline justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Frete
                  </span>
                  <span className="text-sm font-semibold text-foreground tabular-nums">
                    {shippingCost > 0
                      ? formatCurrency(shippingCost)
                      : "A calcular"}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-snug">
                  Esta é apenas uma estimativa base. O valor final pode variar
                  dependendo do tamanho e da quantidade de peças.
                </p>
              </div>

              {/* Divisor */}
              <div className="border-t border-border" />

              {/* Total em Rosa Sakura */}
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Total
                </span>
                <span
                  className="font-black text-sakura tabular-nums"
                  style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)" }}
                >
                  {formatCurrency(grandTotal)}
                </span>
              </div>

              {/* CTA */}
              <button
                type="button"
                onClick={handleCheckout}
                disabled={items.length === 0}
                className="group w-full h-14 rounded-full bg-foreground text-background flex items-center justify-between px-8 text-[11px] font-bold uppercase tracking-widest hover:bg-foreground/85 hover:-translate-y-0.5 transition-all duration-300 hover:shadow-2xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                <span>Finalizar no WhatsApp</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

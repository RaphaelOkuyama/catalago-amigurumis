"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { calcularFreteAction } from "@/app/actions/frete";

function formatCep(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  return digits.length > 5
    ? `${digits.slice(0, 5)}-${digits.slice(5)}`
    : digits;
}

export function ShippingSimulator() {
  const { shippingCost, shippingCep, setShippingCost } = useCartStore();

  const [cep, setCep] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Restaura o CEP salvo ao remontar (carrinho reaberto na mesma sessão)
  const restored = useRef(false);
  useEffect(() => {
    if (restored.current || !shippingCep) return;
    restored.current = true;
    setCep(shippingCep);
  }, [shippingCep]);

  function handleCepChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCep(formatCep(e.target.value));
    setError("");
  }

  async function handleCalculate() {
    const clean = cep.replace(/\D/g, "");
    if (clean.length !== 8) {
      setError("CEP inválido. Verifique e tente novamente.");
      return;
    }
    setIsLoading(true);
    setError("");

    const result = await calcularFreteAction(cep);

    if (result.success) {
      setShippingCost(result.price, cep, result.label);
    } else {
      setError(result.error);
    }
    setIsLoading(false);
  }

  const isComplete = cep.replace(/\D/g, "").length === 8;
  const isCalculated = shippingCost > 0 && shippingCep === cep && cep !== "";

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        Calcular Frete
      </span>

      <div className="flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          value={cep}
          onChange={handleCepChange}
          onKeyDown={(e) => e.key === "Enter" && !isLoading && handleCalculate()}
          placeholder="00000-000"
          maxLength={9}
          aria-label="Digite seu CEP para calcular o frete"
          className="flex-1 min-w-0 h-9 rounded-full border border-border bg-background px-4 text-[16px] leading-none text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-foreground/20 transition-shadow duration-150"
        />
        <button
          type="button"
          onClick={handleCalculate}
          disabled={isLoading || !isComplete}
          aria-label="Calcular frete"
          className="h-9 px-5 rounded-full bg-foreground text-background text-[10px] font-bold uppercase tracking-widest hover:bg-foreground/85 transition-colors duration-200 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
        >
          {isLoading ? (
            <>
              <Loader2 size={11} className="animate-spin" />
              <span>Calculando</span>
            </>
          ) : (
            "Calcular"
          )}
        </button>
      </div>

      {error && (
        <p className="text-[11px] text-destructive font-medium leading-snug">
          {error}
        </p>
      )}

      {isCalculated && (
        <p className="text-[11px] text-muted-foreground leading-snug">
          Estimativa calculada para o CEP {cep}.
        </p>
      )}
    </div>
  );
}

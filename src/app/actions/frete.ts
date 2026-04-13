"use server";

/**
 * Server Action: calcula o frete real via API dos Correios usando correios-brasil.
 * Retorna apenas a opção de menor valor entre PAC e Sedex.
 */

import { calcularPrecoPrazo } from "correios-brasil";

interface CorreiosParams {
  sCepOrigem: string;
  sCepDestino: string;
  nVlPeso: string;
  nCdFormato: string;
  nVlComprimento: string;
  nVlAltura: string;
  nVlLargura: string;
  nCdServico: string[];
  nVlDiametro: string;
}

interface FreteAPIResponse {
  Codigo: string;
  Valor: string;       // "25,70"
  PrazoEntrega: string; // "8" (dias)
  Erro: string;        // "0" = sucesso
  MsgErro: string | null;
}

export interface FreteResult {
  success: true;
  price: number;
  label: string;
  days: string;
}

export interface FreteError {
  success: false;
  error: string;
}

export type FreteResponse = FreteResult | FreteError;

/** "25,70" → 25.70 */
function parseValor(valor: string): number {
  return parseFloat(valor.replace(/\./g, "").replace(",", "."));
}

function formatPrazo(prazo: string): string {
  const n = parseInt(prazo, 10);
  if (isNaN(n) || n <= 0) return "A combinar";
  return n === 1 ? "1 dia útil" : `${n} dias úteis`;
}

const CEP_ORIGEM = "18120000"; // Mairinque, SP

const PARAMS_BASE: Omit<CorreiosParams, "sCepDestino"> = {
  sCepOrigem: CEP_ORIGEM,
  nVlPeso: "0.3",
  nCdFormato: "1",
  nVlComprimento: "16",
  nVlAltura: "11",
  nVlLargura: "11",
  nCdServico: ["04510", "04014"], // PAC e Sedex
  nVlDiametro: "0",
};

export async function calcularFreteAction(
  cep: string
): Promise<FreteResponse> {
  const clean = cep.replace(/\D/g, "");

  if (clean.length !== 8) {
    return {
      success: false,
      error: "CEP inválido. Verifique e tente novamente.",
    };
  }

  try {
    const results: FreteAPIResponse[] = await calcularPrecoPrazo({
      ...PARAMS_BASE,
      sCepDestino: clean,
    });

    if (!Array.isArray(results) || results.length === 0) {
      return {
        success: false,
        error: "Não foi possível calcular o frete. Tente novamente.",
      };
    }

    // Filtra apenas os serviços sem erro
    const valid = results.filter(
      (r) => r.Erro === "0" && r.Valor && r.Valor !== "0,00"
    );

    if (valid.length === 0) {
      const firstMsg = results[0]?.MsgErro;
      return {
        success: false,
        error:
          firstMsg && firstMsg.trim().length > 0
            ? firstMsg
            : "CEP sem cobertura para este serviço. Verifique e tente novamente.",
      };
    }

    // Retorna a opção de menor valor
    const cheapest = valid.reduce((prev, curr) =>
      parseValor(curr.Valor) < parseValor(prev.Valor) ? curr : prev
    );

    return {
      success: true,
      price: parseValor(cheapest.Valor),
      label: cheapest.Codigo === "04510" ? "PAC" : "SEDEX",
      days: formatPrazo(cheapest.PrazoEntrega),
    };
  } catch (err) {
    console.error("[calcularFreteAction]", err);
    return {
      success: false,
      error:
        "Erro ao consultar os Correios. Verifique o CEP e tente novamente.",
    };
  }
}

"use server";

/**
 * Server Action: calcula o frete real via API do Melhor Envio.
 * Retorna apenas a opção de menor valor disponível.
 */

const MELHOR_ENVIO_URL =
  "https://melhorenvio.com.br/api/v2/me/shipment/calculate";

const CEP_ORIGEM = "18120009"; // Mairinque, SP

interface MECompany {
  name: string;
}

interface MEService {
  id: number;
  name: string;
  price: string | null;
  delivery_time: number;
  error?: string | null;
  company: MECompany;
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

function formatDays(days: number): string {
  if (isNaN(days) || days <= 0) return "A combinar";
  return days === 1 ? "1 dia útil" : `${days} dias úteis`;
}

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

  const token = process.env.MELHOR_ENVIO_TOKEN;
  if (!token) {
    return {
      success: false,
      error: "Serviço de frete temporariamente indisponível.",
    };
  }

  try {
    const response = await fetch(MELHOR_ENVIO_URL, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "User-Agent": "SaekoArtes/1.0 (contato@saekoartes.com.br)",
      },
      body: JSON.stringify({
        from: { postal_code: CEP_ORIGEM },
        to: { postal_code: clean },
        products: [
          {
            id: "1",
            width: 11,
            height: 11,
            length: 16,
            weight: 0.3,
            insurance_value: 0,
            quantity: 1,
          },
        ],
      }),
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("[Melhor Envio Erro da API]:", response.status, errorData);
      return {
        success: false,
        error: "Não foi possível calcular o frete. Tente novamente.",
      };
    }

    const services: MEService[] = await response.json();

    // Filtra apenas Correios (ID 1 = PAC, ID 2 = SEDEX) sem erros e com preço
    const correios = services.filter(
      (s) =>
        (s.id === 1 || s.id === 2) &&
        s.price !== null &&
        !s.error &&
        parseFloat(s.price!) > 0
    );

    if (correios.length === 0) {
      return {
        success: false,
        error:
          "CEP sem cobertura pelos Correios. Verifique o CEP e tente novamente.",
      };
    }

    const cheapest = correios.reduce((prev, curr) =>
      parseFloat(curr.price!) < parseFloat(prev.price!) ? curr : prev
    );

    return {
      success: true,
      price: parseFloat(cheapest.price!),
      label: cheapest.name, // "PAC" ou "SEDEX"
      days: formatDays(cheapest.delivery_time),
    };
  } catch (err) {
    console.error("[calcularFreteAction]", err);
    return {
      success: false,
      error: "Erro ao calcular o frete. Verifique o CEP e tente novamente.",
    };
  }
}

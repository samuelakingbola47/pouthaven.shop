import { createServerFn } from "@tanstack/react-start";
import { fallbackRates, type Rates } from "@/lib/money";

export type RatePayload = {
  rates: Rates;
  live: boolean;
};

export const fetchRates = createServerFn({ method: "GET" }).handler(
  async (): Promise<RatePayload> => {
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/NGN", {
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) return { rates: fallbackRates, live: false };
      const data = (await res.json()) as {
        result?: string;
        rates?: Record<string, number>;
      };
      const usd = data.rates?.USD;
      const gbp = data.rates?.GBP;
      const eur = data.rates?.EUR;
      if (data.result !== "success" || !usd || !gbp || !eur) {
        return { rates: fallbackRates, live: false };
      }
      return { rates: { USD: usd, GBP: gbp, EUR: eur }, live: true };
    } catch {
      return { rates: fallbackRates, live: false };
    }
  },
);

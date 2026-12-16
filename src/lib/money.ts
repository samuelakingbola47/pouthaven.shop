export const currencyCodes = ["NGN", "USD", "GBP", "EUR"] as const;

export type CurrencyCode = (typeof currencyCodes)[number];

export type Rates = Record<Exclude<CurrencyCode, "NGN">, number>;

export const currencyMeta: Record<
  CurrencyCode,
  { label: string; symbol: string }
> = {
  NGN: { label: "Nigerian naira", symbol: "₦" },
  USD: { label: "US dollar", symbol: "$" },
  GBP: { label: "British pound", symbol: "£" },
  EUR: { label: "Euro", symbol: "€" },
};

/** Offline fallback captured 14 Dec 2026. Replaced when the live feed responds. */
export const fallbackRates: Rates = {
  USD: 0.000723,
  GBP: 0.000564,
  EUR: 0.000675,
};

export function formatNgn(amount: number) {
  return `₦${Math.round(amount).toLocaleString("en-NG")}`;
}

export function formatMoney(amountNgn: number, currency: CurrencyCode, rates: Rates) {
  if (currency === "NGN") {
    return { label: formatNgn(amountNgn), estimate: false };
  }
  const converted = amountNgn * rates[currency];
  const label = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(converted);
  return { label, estimate: true };
}

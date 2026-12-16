import { create } from "zustand";
import { persist } from "zustand/middleware";
import { fallbackRates, type CurrencyCode, type Rates } from "@/lib/money";

type CurrencyState = {
  currency: CurrencyCode;
  rates: Rates;
  live: boolean;
  setCurrency: (currency: CurrencyCode) => void;
  setRateInfo: (rates: Rates, live: boolean) => void;
};

export const useCurrency = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: "NGN",
      rates: fallbackRates,
      live: false,
      setCurrency: (currency) => set({ currency }),
      setRateInfo: (rates, live) => set({ rates, live }),
    }),
    {
      name: "pouthaven-currency",
      partialize: (state) => ({ currency: state.currency }),
    },
  ),
);

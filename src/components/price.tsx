import { useEffect } from "react";
import { formatMoney } from "@/lib/money";
import { fetchRates } from "@/lib/rates";
import { cn } from "@/lib/cn";
import { useMounted } from "@/components/use-mounted";
import { useCurrency } from "@/stores/currency";

export function RateLoader() {
  const setRateInfo = useCurrency((state) => state.setRateInfo);
  useEffect(() => {
    let cancel = false;
    fetchRates()
      .then((payload) => {
        if (!cancel) setRateInfo(payload.rates, payload.live);
      })
      .catch(() => undefined);
    return () => {
      cancel = true;
    };
  }, [setRateInfo]);
  return null;
}

export function useMoney(amountNgn: number) {
  const mounted = useMounted();
  const currency = useCurrency((state) => state.currency);
  const rates = useCurrency((state) => state.rates);
  const live = useCurrency((state) => state.live);
  const code = mounted ? currency : "NGN";
  const money = formatMoney(amountNgn, code, rates);
  return { ...money, code, live, mounted };
}

export function Price({
  ngn,
  className,
  size = "sm",
}: {
  ngn: number;
  className?: string;
  size?: "sm" | "lg";
}) {
  const money = useMoney(ngn);
  return (
    <span
      className={cn(
        "tabular-nums",
        size === "lg" ? "font-display text-4xl" : "font-medium",
        className,
      )}
    >
      {money.label}
      {money.estimate ? (
        <span className="ml-1 align-super text-xs font-sans font-normal text-muted">est.</span>
      ) : null}
    </span>
  );
}

export function RateNote() {
  const mounted = useMounted();
  const currency = useCurrency((state) => state.currency);
  const live = useCurrency((state) => state.live);
  if (!mounted || currency === "NGN") return null;
  return (
    <p className="text-sm text-muted">
      {live
        ? "Shown with a live exchange rate and marked as an estimate."
        : "Shown with an offline estimate because the live rate could not be reached."}{" "}
      Pout Haven prices and charges stay in Nigerian naira.
    </p>
  );
}

import { currencyCodes, currencyMeta } from "@/lib/money";
import { useMounted } from "@/components/use-mounted";
import { useCurrency } from "@/stores/currency";

export function CurrencySelect({ id }: { id: string }) {
  const mounted = useMounted();
  const currency = useCurrency((state) => state.currency);
  const setCurrency = useCurrency((state) => state.setCurrency);
  return (
    <label className="inline-flex min-h-11 items-center" htmlFor={id}>
      <span className="sr-only">Currency</span>
      <select
        id={id}
        className="bg-transparent text-xs font-medium tracking-wider text-ink"
        value={mounted ? currency : "NGN"}
        onChange={(event) => {
          const next = currencyCodes.find((code) => code === event.target.value);
          if (next) setCurrency(next);
        }}
      >
        {currencyCodes.map((code) => (
          <option key={code} value={code}>
            {code} {currencyMeta[code].symbol}
            {code === "NGN" ? "" : " est."}
          </option>
        ))}
      </select>
    </label>
  );
}

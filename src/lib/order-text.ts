import { brand } from "@/lib/brand";
import { getCatalogItem } from "@/lib/catalog";
import { formatNgn } from "@/lib/money";
import type { CartLine } from "@/stores/cart";

export type ResolvedLine = {
  id: string;
  qty: number;
  name: string;
  unit: number;
  total: number;
};

export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  return lines.flatMap((line) => {
    const item = getCatalogItem(line.id);
    if (!item) return [];
    return [
      {
        id: item.id,
        qty: line.qty,
        name: item.name,
        unit: item.priceNgn,
        total: item.priceNgn * line.qty,
      },
    ];
  });
}

export function subtotalOf(lines: ResolvedLine[]) {
  return lines.reduce((sum, line) => sum + line.total, 0);
}

export function orderMessage(
  lines: ResolvedLine[],
  details?: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    region?: string;
    country?: string;
    method?: string;
  },
) {
  const subtotal = subtotalOf(lines);
  const items =
    lines.length === 0
      ? "No products selected yet."
      : lines
          .map((line) => `• ${line.name} × ${line.qty} — ${formatNgn(line.total)}`)
          .join("\n");
  const extra = details
    ? [
        details.name ? `Name: ${details.name}` : "",
        details.phone ? `Phone: ${details.phone}` : "",
        details.email ? `Email: ${details.email}` : "",
        details.address ? `Address: ${details.address}` : "",
        [details.city, details.region, details.country].filter(Boolean).join(", ")
          ? `Place: ${[details.city, details.region, details.country].filter(Boolean).join(", ")}`
          : "",
        details.method ? `Delivery: ${details.method}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    : "";
  return [
    `Hello ${brand.name}, I would like to order:`,
    "",
    items,
    "",
    `Subtotal: ${formatNgn(subtotal)}`,
    "Delivery fee: to be confirmed",
    "Payment: not taken on the website yet",
    extra,
  ]
    .filter((part) => part !== "")
    .join("\n");
}

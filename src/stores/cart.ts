import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  id: string;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  open: boolean;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
};

function clampQty(qty: number) {
  return Math.max(1, Math.min(10, Math.round(qty)));
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      add: (id, qty = 1) =>
        set((state) => {
          const nextQty = clampQty(qty);
          const existing = state.lines.find((line) => line.id === id);
          const lines = existing
            ? state.lines.map((line) =>
                line.id === id ? { ...line, qty: clampQty(line.qty + nextQty) } : line,
              )
            : [...state.lines, { id, qty: nextQty }];
          return { lines, open: true };
        }),
      setQty: (id, qty) =>
        set((state) => ({
          lines:
            qty < 1
              ? state.lines.filter((line) => line.id !== id)
              : state.lines.map((line) =>
                  line.id === id ? { ...line, qty: clampQty(qty) } : line,
                ),
        })),
      remove: (id) =>
        set((state) => ({ lines: state.lines.filter((line) => line.id !== id) })),
      clear: () => set({ lines: [] }),
      setOpen: (open) => set({ open }),
    }),
    {
      name: "pouthaven-cart",
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

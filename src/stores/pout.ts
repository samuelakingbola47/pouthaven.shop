import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RememberedShade = {
  id: string;
  name: string;
};

type PoutState = {
  shades: RememberedShade[];
  remember: (shades: RememberedShade[]) => void;
};

export const usePoutMemory = create<PoutState>()(
  persist(
    (set) => ({
      shades: [],
      remember: (shades) => set({ shades }),
    }),
    { name: "pouthaven-pout" },
  ),
);

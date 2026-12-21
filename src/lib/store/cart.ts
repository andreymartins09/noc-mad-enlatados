"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { productBySlug } from "@/lib/catalog/queries";

export interface CartLine {
  /** Chave de linha = slug + tamanho */
  key: string;
  slug: string;
  name: string;
  size: string;
  price: number;
  qty: number;
  /** Snapshot mínimo da cor, para render sem depender do catálogo */
  fabric: string;
  print: string;
  kind: string;
}

export interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  lastAdded: string | null;
  /** Evita divergência entre SSR e cliente até o storage ser lido */
  hydrated: boolean;
  add: (input: { slug: string; size: string; qty?: number }) => boolean;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setHydrated: () => void;
}

const lineKey = (slug: string, size: string) => `${slug}::${size}`;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      lastAdded: null,
      hydrated: false,

      add: ({ slug, size, qty = 1 }) => {
        const product = productBySlug(slug);
        if (!product || !product.available) return false;
        if (!size || !product.sizes.includes(size)) return false;

        const key = lineKey(slug, size);
        const lines = [...get().lines];
        const existing = lines.find((l) => l.key === key);
        if (existing) {
          existing.qty = Math.min(99, existing.qty + qty);
        } else {
          lines.push({
            key,
            slug,
            name: product.name,
            size,
            price: product.price,
            qty,
            fabric: product.colorway.fabric,
            print: product.colorway.print,
            kind: product.kind,
          });
        }
        set({ lines, lastAdded: key });
        return true;
      },

      remove: (key) => set({ lines: get().lines.filter((l) => l.key !== key) }),

      setQty: (key, qty) => {
        const clean = Math.max(0, Math.min(99, Math.floor(qty)));
        if (clean === 0) {
          set({ lines: get().lines.filter((l) => l.key !== key) });
          return;
        }
        set({
          lines: get().lines.map((l) => (l.key === key ? { ...l, qty: clean } : l)),
        });
      },

      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set({ isOpen: !get().isOpen }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "mad-cart-shopify-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ lines: s.lines }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);

export const cartCount = (lines: CartLine[]): number =>
  lines.reduce((sum, l) => sum + l.qty, 0);

export const cartSubtotal = (lines: CartLine[]): number =>
  lines.reduce((sum, l) => sum + l.price * l.qty, 0);

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Product } from "./types";

// ---------------- CARRITO ----------------
interface CartState {
  lines: CartLine[];
  coupon: string | null;
  add: (p: Product, size: string, color: string, qty?: number) => void;
  remove: (productId: string, size: string, color: string) => void;
  setQty: (productId: string, size: string, color: string, qty: number) => void;
  clear: () => void;
  applyCoupon: (code: string) => boolean;
  subtotal: () => number;
  discount: () => number;
  count: () => number;
}

const COUPONS: Record<string, number> = { VANTHEL10: 0.1, BOSQUE20: 0.2, RUNA15: 0.15 };

const sameLine = (l: CartLine, id: string, size: string, color: string) =>
  l.productId === id && l.size === size && l.color === color;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      coupon: null,
      add: (p, size, color, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => sameLine(l, p.id, size, color));
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                sameLine(l, p.id, size, color) ? { ...l, qty: l.qty + qty } : l
              )
            };
          }
          return {
            lines: [
              ...s.lines,
              { productId: p.id, slug: p.slug, name: p.name, price: p.price, image: p.images[0], size, color, qty }
            ]
          };
        }),
      remove: (id, size, color) =>
        set((s) => ({ lines: s.lines.filter((l) => !sameLine(l, id, size, color)) })),
      setQty: (id, size, color, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (sameLine(l, id, size, color) ? { ...l, qty: Math.max(0, qty) } : l))
            .filter((l) => l.qty > 0)
        })),
      clear: () => set({ lines: [], coupon: null }),
      applyCoupon: (code) => {
        const key = code.trim().toUpperCase();
        if (COUPONS[key] !== undefined) {
          set({ coupon: key });
          return true;
        }
        return false;
      },
      subtotal: () => get().lines.reduce((sum, l) => sum + l.price * l.qty, 0),
      discount: () => {
        const c = get().coupon;
        if (!c) return 0;
        return Math.round(get().subtotal() * (COUPONS[c] ?? 0));
      },
      count: () => get().lines.reduce((sum, l) => sum + l.qty, 0)
    }),
    { name: "vanthel-cart" }
  )
);

// ---------------- FAVORITOS ----------------
interface FavState {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
}

export const useFavorites = create<FavState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id]
        })),
      has: (id) => get().ids.includes(id),
      clear: () => set({ ids: [] })
    }),
    { name: "vanthel-favorites" }
  )
);

// ---------------- CUENTA (mock) ----------------
interface AuthState {
  user: { name: string; email: string } | null;
  login: (email: string, _password: string) => void;
  register: (name: string, email: string, _password: string) => void;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email) => set({ user: { name: email.split("@")[0], email } }),
      register: (name, email) => set({ user: { name, email } }),
      logout: () => set({ user: null })
    }),
    { name: "vanthel-auth" }
  )
);

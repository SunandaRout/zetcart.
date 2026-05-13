import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = { id: string; qty: number };

type AuthUser = { email: string; name: string; isAdmin: boolean };

type CartState = {
  items: CartItem[];
  add: (id: string, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (id, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.id === id);
          if (existing) {
            return { items: s.items.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)) };
          }
          return { items: [...s.items, { id, qty }] };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "zetcart_cart" },
  ),
);

type WishlistState = {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
};

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id],
        })),
      has: (id) => get().ids.includes(id),
    }),
    { name: "zetcart_wishlist" },
  ),
);

type AuthState = {
  user: AuthUser | null;
  signup: (email: string, name: string, password: string) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      signup: (email, name) => {
        const isAdmin = email.toLowerCase() === "admin@zetcart.in";
        set({ user: { email, name, isAdmin } });
      },
      login: (email) => {
        const isAdmin = email.toLowerCase() === "admin@zetcart.in";
        set({ user: { email, name: email.split("@")[0], isAdmin } });
        return true;
      },
      logout: () => set({ user: null }),
    }),
    { name: "zetcart_auth" },
  ),
);

import { create } from "zustand";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: any;
  variant?: string;           // tambahan untuk ukuran/varian
  stock?: number;             // tambahan info stok
  estimatedDelivery?: string; // tambahan estimasi pengiriman
};

type CartStore = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void; // untuk tombol +/-
  clearCart: () => void;
  totalPrice: () => number;
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],

  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find((p) => p.id === item.id);
      if (existing) {
        return {
          cart: state.cart.map((p) =>
            p.id === item.id
              ? { ...p, quantity: p.quantity + 1 }
              : p
          ),
        };
      }
      return { cart: [...state.cart, { ...item, quantity: 1 }] };
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  updateQuantity: (id, qty) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id ? { ...item, quantity: qty } : item
      ),
    })),

  clearCart: () => set({ cart: [] }),

  totalPrice: () =>
    get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
}));

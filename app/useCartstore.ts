import { create } from "zustand";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: any;
  quantity: number;
  stock: number;
  type?: string; // ✅ tambahkan untuk identifikasi jenis produk
  warna?: string;
  size?: string;
  catatan?: string;
};

type CartStore = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, newQuantity: number) => void;
  updateVariant: (
    id: string,
    updated: Partial<Pick<CartItem, "warna" | "size" | "catatan">>
  ) => void;
  totalPrice: () => number;
  clearCart: () => void; // ✅ ditambahkan untuk reset keranjang
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],

  // ✅ Tambah item ke cart
  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find((p) => p.id === item.id);
      if (existing) {
        return {
          cart: state.cart.map((p) =>
            p.id === item.id
              ? {
                  ...p,
                  quantity:
                    p.quantity + item.quantity > p.stock
                      ? p.stock
                      : p.quantity + item.quantity,
                }
              : p
          ),
        };
      } else {
        return {
          cart: [...state.cart, { ...item, stock: item.stock ?? 25 }],
        };
      }
    }),

  // ✅ Hapus item dari cart
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  // ✅ Update jumlah item (real-time)
  updateQuantity: (id, newQuantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                newQuantity > item.stock ? item.stock : Math.max(1, newQuantity),
            }
          : item
      ),
    })),

  // ✅ Update varian seperti warna, ukuran, catatan
  updateVariant: (id, updated) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id ? { ...item, ...updated } : item
      ),
    })),

  // ✅ Hitung total harga semua item
  totalPrice: () =>
    get().cart.reduce((total, item) => total + item.price * item.quantity, 0),

  // ✅ Kosongkan keranjang (buat halaman payment)
  clearCart: () => set({ cart: [] }),
}));

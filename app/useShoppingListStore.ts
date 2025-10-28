// useShoppingListStore.ts
import { create } from "zustand";

export type ShoppingItem = {
  id: string;
  nama: string;
  quantity: number;
  kategori: string;
  sudahDibeli: boolean;
};

type ShoppingListStore = {
  items: ShoppingItem[];
  addItem: (item: ShoppingItem) => void;
  removeItem: (id: string) => void;
  editItem: (id: string, updated: Partial<ShoppingItem>) => void;
  toggleStatus: (id: string) => void;
};

export const useShoppingListStore = create<ShoppingListStore>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  editItem: (id, updated) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, ...updated } : i
      ),
    })),
  toggleStatus: (id) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, sudahDibeli: !i.sudahDibeli } : i
      ),
    })),
}));

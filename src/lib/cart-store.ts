import type { MenuItem } from "./menu-data";
import { useSyncExternalStore } from "react";

export type CartItem = MenuItem & { qty: number };

let state: { items: CartItem[]; open: boolean } = { items: [], open: false };
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export const cartStore = {
  add(it: MenuItem) {
    const existing = state.items.find((i) => i.id === it.id);
    state = existing
      ? { ...state, items: state.items.map((i) => (i.id === it.id ? { ...i, qty: i.qty + 1 } : i)) }
      : { ...state, items: [...state.items, { ...it, qty: 1 }], open: true };
    notify();
  },
  remove(id: string) {
    state = { ...state, items: state.items.filter((i) => i.id !== id) };
    notify();
  },
  setQty(id: string, qty: number) {
    state = {
      ...state,
      items:
        qty <= 0
          ? state.items.filter((i) => i.id !== id)
          : state.items.map((i) => (i.id === id ? { ...i, qty } : i)),
    };
    notify();
  },
  clear() {
    state = { ...state, items: [] };
    notify();
  },
  setOpen(o: boolean) {
    state = { ...state, open: o };
    notify();
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
  get() {
    return state;
  },
};

export function useCart() {
  return useSyncExternalStore(cartStore.subscribe, cartStore.get, cartStore.get);
}

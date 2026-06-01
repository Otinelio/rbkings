import { useSyncExternalStore } from "react";
import { MENU as DEFAULT_MENU, type MenuItem } from "./menu-data";

const STORAGE_KEY = "rbkings_menu";

function loadFromStorage(): MenuItem[] {
  if (typeof window === "undefined") return DEFAULT_MENU;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as MenuItem[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* ignore */
  }
  return [...DEFAULT_MENU];
}

function persist(items: MenuItem[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
}

let items = loadFromStorage();
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export const menuStore = {
  getItems() {
    return items;
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  add(item: MenuItem) {
    items = [...items, item];
    persist(items);
    notify();
  },
  update(id: string, patch: Partial<MenuItem>) {
    items = items.map((i) => (i.id === id ? { ...i, ...patch } : i));
    persist(items);
    notify();
  },
  remove(id: string) {
    items = items.filter((i) => i.id !== id);
    persist(items);
    notify();
  },
  reset() {
    items = [...DEFAULT_MENU];
    persist(items);
    notify();
  },
};

export function useMenu() {
  return useSyncExternalStore(menuStore.subscribe, menuStore.getItems, () => DEFAULT_MENU);
}

export function useSignatures() {
  const menu = useMenu();
  return menu.filter((m) => m.badge === "SIGNATURE");
}

export function newMenuId() {
  return `item-${Date.now().toString(36)}`;
}

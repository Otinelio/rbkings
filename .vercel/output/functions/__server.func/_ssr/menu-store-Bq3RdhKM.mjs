import { r as reactExports } from "../_libs/react.mjs";
import { M as MENU } from "./router-DXvGZrqJ.mjs";
const STORAGE_KEY = "rbkings_menu";
function loadFromStorage() {
  if (typeof window === "undefined") return MENU;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
  }
  return [...MENU];
}
function persist(items2) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items2));
  }
}
let items = loadFromStorage();
const listeners = /* @__PURE__ */ new Set();
const notify = () => listeners.forEach((l) => l());
const menuStore = {
  getItems() {
    return items;
  },
  subscribe(l) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  add(item) {
    items = [...items, item];
    persist(items);
    notify();
  },
  update(id, patch) {
    items = items.map((i) => i.id === id ? { ...i, ...patch } : i);
    persist(items);
    notify();
  },
  remove(id) {
    items = items.filter((i) => i.id !== id);
    persist(items);
    notify();
  },
  reset() {
    items = [...MENU];
    persist(items);
    notify();
  }
};
function useMenu() {
  return reactExports.useSyncExternalStore(menuStore.subscribe, menuStore.getItems, () => MENU);
}
function useSignatures() {
  const menu = useMenu();
  return menu.filter((m) => m.badge === "SIGNATURE");
}
function newMenuId() {
  return `item-${Date.now().toString(36)}`;
}
export {
  useSignatures as a,
  menuStore as m,
  newMenuId as n,
  useMenu as u
};

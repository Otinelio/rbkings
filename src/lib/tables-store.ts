import { useSyncExternalStore } from "react";

const STORAGE_KEY = "rbkings_tables";
const DEFAULT_TABLES = ["1", "2", "3", "4", "5", "6", "7", "8"];

function loadFromStorage(): string[] {
  if (typeof window === "undefined") return DEFAULT_TABLES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as string[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* ignore */
  }
  return [...DEFAULT_TABLES];
}

function persist(tables: string[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tables));
  }
}

function sortTables(tables: string[]) {
  return [...tables].sort((a, b) => {
    const na = Number(a);
    const nb = Number(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
    return a.localeCompare(b, "fr");
  });
}

let tables = sortTables(loadFromStorage());
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export const tablesStore = {
  getTables() {
    return tables;
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  add(num: string) {
    const n = num.trim();
    if (!n || tables.includes(n)) return false;
    tables = sortTables([...tables, n]);
    persist(tables);
    notify();
    return true;
  },
  addMany(nums: string[]) {
    const next = new Set(tables);
    for (const raw of nums) {
      const n = raw.trim();
      if (n) next.add(n);
    }
    tables = sortTables([...next]);
    persist(tables);
    notify();
  },
  remove(num: string) {
    tables = tables.filter((t) => t !== num);
    persist(tables);
    notify();
  },
};

export function useTables() {
  return useSyncExternalStore(tablesStore.subscribe, tablesStore.getTables, () => DEFAULT_TABLES);
}

/** Parse "1,2,3" or "1-10" into table numbers */
export function parseTableInput(input: string): string[] {
  const result: string[] = [];
  for (const part of input.split(/[,;\s]+/)) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const range = trimmed.match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      const start = Number(range[1]);
      const end = Number(range[2]);
      const lo = Math.min(start, end);
      const hi = Math.max(start, end);
      for (let i = lo; i <= hi; i++) result.push(String(i));
    } else {
      result.push(trimmed);
    }
  }
  return result;
}

export function tableQrUrl(num: string) {
  const base = typeof window !== "undefined" ? window.location.origin : "";
  return `${base}/table/${num}`;
}

export function tableQrSrc(num: string) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(tableQrUrl(num))}&color=0D0D0D&bgcolor=FAF5E4`;
}

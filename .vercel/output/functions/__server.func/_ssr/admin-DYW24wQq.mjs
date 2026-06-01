import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { P as PinGuard } from "./PinGuard-Dbk_cL-n.mjs";
import { f as fmtPrice } from "./router-DXvGZrqJ.mjs";
import { u as useMenu, m as menuStore, a as useSignatures, n as newMenuId } from "./menu-store-Bq3RdhKM.mjs";
import { h as Crown, m as Plus, T as Trash2, Q as QrCode, P as Pencil } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const CATEGORIES = ["riz", "poissons", "volailles", "boissons", "desserts"];
const emptyMenuForm = (defaults) => ({
  name: "",
  description: "",
  price: "",
  category: "riz",
  badge: "",
  image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
  ...defaults
});
function menuItemToForm(item) {
  return {
    name: item.name,
    description: item.description,
    price: String(item.price),
    category: item.category,
    badge: item.badge ?? "",
    image: item.image
  };
}
function formToMenuItem(values, id) {
  const price = Number(values.price);
  if (!values.name.trim() || !values.description.trim() || Number.isNaN(price) || price < 0) {
    return null;
  }
  return {
    id,
    name: values.name.trim(),
    description: values.description.trim(),
    price,
    category: values.category,
    badge: values.badge || void 0,
    image: values.image.trim() || "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80"
  };
}
function MenuItemForm({ values, onChange, lockSignature }) {
  const set = (patch) => onChange({ ...values, ...patch });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "sm:col-span-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-num text-xs", style: { color: "#D4A017", letterSpacing: "0.15em" }, children: "Nom" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-material mt-1 w-full", value: values.name, onChange: (e) => set({ name: e.target.value }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "sm:col-span-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-num text-xs", style: { color: "#D4A017", letterSpacing: "0.15em" }, children: "Description" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: "input-material mt-1 w-full resize-y",
          rows: 2,
          value: values.description,
          onChange: (e) => set({ description: e.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-num text-xs", style: { color: "#D4A017", letterSpacing: "0.15em" }, children: "Prix (FCFA)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "number",
          min: 0,
          className: "input-material mt-1 w-full",
          value: values.price,
          onChange: (e) => set({ price: e.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-num text-xs", style: { color: "#D4A017", letterSpacing: "0.15em" }, children: "Catégorie" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          className: "input-material mt-1 w-full",
          value: values.category,
          onChange: (e) => set({ category: e.target.value }),
          children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c))
        }
      )
    ] }),
    !lockSignature && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-num text-xs", style: { color: "#D4A017", letterSpacing: "0.15em" }, children: "Badge" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          className: "input-material mt-1 w-full",
          value: values.badge,
          onChange: (e) => set({ badge: e.target.value }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Aucun" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "SIGNATURE", children: "SIGNATURE" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "POPULAIRE", children: "POPULAIRE" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: lockSignature ? "sm:col-span-2" : "", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-num text-xs", style: { color: "#D4A017", letterSpacing: "0.15em" }, children: "Image (URL)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-material mt-1 w-full", value: values.image, onChange: (e) => set({ image: e.target.value }) })
    ] })
  ] });
}
function MenuManager() {
  const menu = useMenu();
  const [editingId, setEditingId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(null);
  const startCreate = () => {
    setEditingId(null);
    setForm(emptyMenuForm());
  };
  const startEdit = (item) => {
    setEditingId(item.id);
    setForm(menuItemToForm(item));
  };
  const cancel = () => {
    setEditingId(null);
    setForm(null);
  };
  const save = () => {
    if (!form) return;
    const id = editingId ?? newMenuId();
    const item = formToMenuItem(form, id);
    if (!item) return;
    if (editingId) menuStore.update(editingId, item);
    else menuStore.add(item);
    cancel();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif", style: { fontSize: "1.8rem" }, children: "Carte & Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-1", style: { color: "#8A7A5E" }, children: "Ajouter, modifier ou supprimer les plats affichés sur le site et aux tables" })
      ] }),
      !form && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: startCreate, className: "btn-gold inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Nouveau plat"
      ] })
    ] }),
    form && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 rounded-xl p-6", style: { background: "#FFF8ED", border: "1px solid #D4A017" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h-serif mb-4", style: { fontSize: "1.2rem" }, children: editingId ? "Modifier le plat" : "Nouveau plat" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemForm, { values: form, onChange: setForm }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: save, className: "btn-gold", children: "Enregistrer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancel, className: "btn-outline-gold", children: "Annuler" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[640px] text-sm", style: { fontFamily: "Space Grotesk" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { style: { borderBottom: "2px solid #D4A017" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          style: {
            textAlign: "left",
            color: "#D4A017",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontSize: "0.7rem"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-2", children: "Plat" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-2", children: "Catégorie" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-2", children: "Prix" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 pr-2", children: "Badge" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2", children: "Actions" })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: menu.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderBottom: "1px solid rgba(212,160,23,0.2)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 pr-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs", style: { color: "#8A7A5E" }, children: [
            item.description.slice(0, 60),
            item.description.length > 60 ? "…" : ""
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-2 capitalize", children: item.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "t-num py-3 pr-2", style: { color: "#D4A017" }, children: fmtPrice(item.price) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-2", children: item.badge ?? "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => startEdit(item),
              className: "btn-outline-gold inline-flex items-center gap-1 px-2 py-1 text-xs",
              "aria-label": `Modifier ${item.name}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3 w-3" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                if (confirm(`Supprimer « ${item.name} » ?`)) menuStore.remove(item.id);
              },
              className: "inline-flex items-center gap-1 rounded px-2 py-1 text-xs",
              style: { border: "1px solid #B4451F", color: "#B4451F" },
              "aria-label": `Supprimer ${item.name}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
            }
          )
        ] }) })
      ] }, item.id)) })
    ] }) })
  ] });
}
function SignaturesManager() {
  const signatures = useSignatures();
  const [editingId, setEditingId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(null);
  const startCreate = () => {
    setEditingId(null);
    setForm(emptyMenuForm({ badge: "SIGNATURE" }));
  };
  const startEdit = (item) => {
    setEditingId(item.id);
    setForm(menuItemToForm({ ...item, badge: "SIGNATURE" }));
  };
  const cancel = () => {
    setEditingId(null);
    setForm(null);
  };
  const save = () => {
    if (!form) return;
    const id = editingId ?? newMenuId();
    const item = formToMenuItem({ ...form, badge: "SIGNATURE" }, id);
    if (!item) return;
    if (editingId) menuStore.update(editingId, { ...item, badge: "SIGNATURE" });
    else menuStore.add({ ...item, badge: "SIGNATURE" });
    cancel();
  };
  const removeSignature = (item) => {
    if (confirm(`Retirer « ${item.name} » des Spécialités Maison ? (le plat reste au menu)`)) {
      menuStore.update(item.id, { badge: void 0 });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif", style: { fontSize: "1.8rem" }, children: "Spécialités Maison" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-1", style: { color: "#8A7A5E" }, children: "Plats affichés sur l'accueil (section « Les Plats du Roi »), badge SIGNATURE" })
      ] }),
      !form && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: startCreate, className: "btn-gold inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " Nouvelle spécialité"
      ] })
    ] }),
    form && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 rounded-xl p-6", style: { background: "#FFF8ED", border: "1px solid #D4A017" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h-serif mb-4", style: { fontSize: "1.2rem" }, children: editingId ? "Modifier la spécialité" : "Nouvelle spécialité" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemForm, { values: form, onChange: setForm, lockSignature: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: save, className: "btn-gold", children: "Enregistrer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: cancel, className: "btn-outline-gold", children: "Annuler" })
      ] })
    ] }),
    signatures.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-8", style: { color: "#8A7A5E" }, children: "Aucune spécialité. Ajoutez-en pour les afficher sur la page d'accueil." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: signatures.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "article",
      {
        className: "overflow-hidden rounded-xl",
        style: { background: "#FFF8ED", border: "1px solid rgba(212,160,23,0.5)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 140 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.image, alt: item.name, className: "h-full w-full object-cover" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "t-editorial font-semibold", style: { fontSize: "1.2rem" }, children: item.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm", style: { color: "#8A7A5E" }, children: item.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-num mt-2", style: { color: "#D4A017", fontSize: "1.3rem" }, children: fmtPrice(item.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => startEdit(item),
                  className: "btn-outline-gold inline-flex flex-1 items-center justify-center gap-1 text-xs",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3 w-3" }),
                    " Modifier"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => removeSignature(item),
                  className: "inline-flex items-center justify-center gap-1 rounded px-3 py-2 text-xs",
                  style: { border: "1px solid #B4451F", color: "#B4451F" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
                }
              )
            ] })
          ] })
        ]
      },
      item.id
    )) })
  ] });
}
const STORAGE_KEY = "rbkings_tables";
const DEFAULT_TABLES = ["1", "2", "3", "4", "5", "6", "7", "8"];
function loadFromStorage() {
  if (typeof window === "undefined") return DEFAULT_TABLES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
  }
  return [...DEFAULT_TABLES];
}
function persist(tables2) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tables2));
  }
}
function sortTables(tables2) {
  return [...tables2].sort((a, b) => {
    const na = Number(a);
    const nb = Number(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
    return a.localeCompare(b, "fr");
  });
}
let tables = sortTables(loadFromStorage());
const listeners = /* @__PURE__ */ new Set();
const notify = () => listeners.forEach((l) => l());
const tablesStore = {
  getTables() {
    return tables;
  },
  subscribe(l) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  add(num) {
    const n = num.trim();
    if (!n || tables.includes(n)) return false;
    tables = sortTables([...tables, n]);
    persist(tables);
    notify();
    return true;
  },
  addMany(nums) {
    const next = new Set(tables);
    for (const raw of nums) {
      const n = raw.trim();
      if (n) next.add(n);
    }
    tables = sortTables([...next]);
    persist(tables);
    notify();
  },
  remove(num) {
    tables = tables.filter((t) => t !== num);
    persist(tables);
    notify();
  }
};
function useTables() {
  return reactExports.useSyncExternalStore(tablesStore.subscribe, tablesStore.getTables, () => DEFAULT_TABLES);
}
function parseTableInput(input) {
  const result = [];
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
function tableQrUrl(num) {
  const base = typeof window !== "undefined" ? window.location.origin : "";
  return `${base}/table/${num}`;
}
function tableQrSrc(num) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(tableQrUrl(num))}&color=0D0D0D&bgcolor=FAF5E4`;
}
function TablesQrManager() {
  const tables2 = useTables();
  const [single, setSingle] = reactExports.useState("");
  const [bulk, setBulk] = reactExports.useState("");
  const addSingle = () => {
    if (!single.trim()) return;
    if (!tablesStore.add(single.trim())) {
      alert("Cette table existe déjà.");
      return;
    }
    setSingle("");
  };
  const addBulk = () => {
    const nums = parseTableInput(bulk);
    if (nums.length === 0) {
      alert("Indiquez des numéros (ex. 9,10 ou 9-15).");
      return;
    }
    tablesStore.addMany(nums);
    setBulk("");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif", style: { fontSize: "1.8rem" }, children: "QR Codes — Tables" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-1", style: { color: "#8A7A5E" }, children: "Gérez plusieurs tables et téléchargez un QR par table" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl p-5", style: { background: "#FFF8ED", border: "1px solid rgba(212,160,23,0.4)", minWidth: 220 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "t-num text-xs", style: { color: "#D4A017", letterSpacing: "0.15em" }, children: "Ajouter une table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: single,
              onChange: (e) => setSingle(e.target.value),
              placeholder: "ex. 12",
              className: "input-material flex-1",
              onKeyDown: (e) => e.key === "Enter" && addSingle()
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: addSingle, className: "btn-gold inline-flex items-center gap-1 px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex-1 rounded-xl p-5",
          style: { background: "#FFF8ED", border: "1px solid rgba(212,160,23,0.4)", minWidth: 280 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "t-num text-xs", style: { color: "#D4A017", letterSpacing: "0.15em" }, children: "Ajouter plusieurs (9,10 ou 9-15)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  value: bulk,
                  onChange: (e) => setBulk(e.target.value),
                  placeholder: "1,2,3 ou 9-20",
                  className: "input-material min-w-[200px] flex-1",
                  onKeyDown: (e) => e.key === "Enter" && addBulk()
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: addBulk, className: "btn-outline-gold", children: "Ajouter la série" })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-sm", style: { fontFamily: "Space Grotesk", color: "#8A7A5E" }, children: [
      tables2.length,
      " table",
      tables2.length > 1 ? "s" : "",
      " enregistrée",
      tables2.length > 1 ? "s" : ""
    ] }),
    tables2.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-6", style: { color: "#8A7A5E" }, children: "Aucune table. Ajoutez au moins un numéro pour générer des QR." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: tables2.map((num) => {
      const url = tableQrUrl(num);
      const src = tableQrSrc(num);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl p-4",
          style: { background: "#FFF8ED", border: "1px solid #D4A017" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "t-num", style: { color: "#D4A017", fontSize: "1.4rem" }, children: [
                "Table ",
                num
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    if (confirm(`Supprimer la table ${num} ?`)) tablesStore.remove(num);
                  },
                  className: "rounded p-1",
                  style: { color: "#B4451F" },
                  "aria-label": `Supprimer table ${num}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: `QR table ${num}`, width: 220, height: 220, className: "mx-auto mt-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 break-all text-xs", style: { color: "#8A7A5E" }, children: url }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: src,
                download: `rbkings-table-${num}.png`,
                className: "btn-gold mt-3 flex w-full items-center justify-center gap-2 text-sm",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-4 w-4" }),
                  " Télécharger"
                ]
              }
            )
          ]
        },
        num
      );
    }) })
  ] });
}
const TABS = [{
  id: "qr",
  label: "QR Tables"
}, {
  id: "menu",
  label: "Carte / Menu"
}, {
  id: "signatures",
  label: "Spécialités"
}, {
  id: "history",
  label: "Historique"
}, {
  id: "settings",
  label: "Paramètres"
}];
function AdminPanel() {
  const [tab, setTab] = reactExports.useState("qr");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: {
    background: "#FAF5E4"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "flex items-center justify-between px-6 py-4", style: {
      background: "#FFF8ED",
      borderBottom: "2px solid #D4A017"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-6 w-6", style: {
        color: "#D4A017"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-display", style: {
        fontSize: "1.2rem"
      }, children: "Administration" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-[220px_1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "border-r p-5", style: {
        background: "#FFF8ED",
        borderColor: "rgba(212,160,23,0.3)",
        minHeight: "70vh"
      }, children: TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(t.id), className: "block w-full rounded px-3 py-2 text-left text-sm", style: {
        fontFamily: "Space Grotesk",
        fontWeight: 500,
        color: tab === t.id ? "#0D0D0D" : "#2D2D2D",
        background: tab === t.id ? "rgba(212,160,23,0.15)" : "transparent",
        borderLeft: tab === t.id ? "3px solid #D4A017" : "3px solid transparent",
        marginBottom: 4
      }, children: t.label }, t.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "p-6", children: [
        tab === "qr" && /* @__PURE__ */ jsxRuntimeExports.jsx(TablesQrManager, {}),
        tab === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuManager, {}),
        tab === "signatures" && /* @__PURE__ */ jsxRuntimeExports.jsx(SignaturesManager, {}),
        tab === "history" && /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryView, {}),
        tab === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsView, {})
      ] })
    ] })
  ] });
}
function HistoryView() {
  const orders = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("rbkings_orders") || "[]") : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif", style: {
      fontSize: "1.8rem"
    }, children: "Historique des commandes" }),
    orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-6", style: {
      color: "#8A7A5E"
    }, children: "Aucune commande enregistrée." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "mt-6 w-full text-sm", style: {
      fontFamily: "Space Grotesk"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { style: {
        borderBottom: "2px solid #D4A017"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: {
        textAlign: "left",
        color: "#D4A017",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        fontSize: "0.75rem"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2", children: "Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Client" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Statut" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: orders.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: {
        borderBottom: "1px solid rgba(212,160,23,0.2)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "t-num py-2", style: {
          color: "#D4A017",
          fontSize: "1.1rem"
        }, children: o.table }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: o.customer }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "t-num", style: {
          color: "#0D0D0D"
        }, children: [
          o.total.toLocaleString("fr-FR"),
          " FCFA"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: o.status }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: {
          color: "#8A7A5E"
        }, children: new Date(o.ts).toLocaleString("fr-FR") })
      ] }, o.id)) })
    ] })
  ] });
}
function SettingsView() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif", style: {
      fontSize: "1.8rem"
    }, children: "Paramètres" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-6 space-y-3", style: {
      fontFamily: "Space Grotesk",
      color: "#2D2D2D"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "WhatsApp :" }),
        " +228 90 75 86 86"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Adresse :" }),
        " Adidoadin, derrière Ramco, Lomé"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "PIN Admin / Réception :" }),
        " 9999"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Horaires :" }),
        " 11h00 – 23h00 tous les jours"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "text-sm", style: {
        color: "#8A7A5E"
      }, children: "Menu, spécialités et tables sont enregistrés dans le navigateur (localStorage) de cet appareil." })
    ] })
  ] });
}
const SplitComponent = () => /* @__PURE__ */ jsxRuntimeExports.jsx(PinGuard, { pin: "9999", label: "Espace Administration", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminPanel, {}) });
export {
  SplitComponent as component
};

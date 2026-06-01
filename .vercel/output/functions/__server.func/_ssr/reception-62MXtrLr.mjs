import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { P as PinGuard } from "./PinGuard-Dbk_cL-n.mjs";
import { f as fmtPrice } from "./router-DXvGZrqJ.mjs";
import { h as Crown } from "../_libs/lucide-react.mjs";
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
const STATUS_META = {
  pending: {
    dot: "#D4A017",
    label: "En attente"
  },
  confirmed: {
    dot: "#3B82F6",
    label: "Confirmé"
  },
  served: {
    dot: "#10B981",
    label: "Servi"
  }
};
function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.frequency.setValueAtTime(880, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.2);
    g.gain.setValueAtTime(0.18, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.5);
    o.start();
    o.stop(ctx.currentTime + 0.5);
  } catch {
  }
}
function ReceptionDash() {
  const [orders, setOrders] = reactExports.useState([]);
  const [lastIds, setLastIds] = reactExports.useState(/* @__PURE__ */ new Set());
  reactExports.useEffect(() => {
    const load = () => {
      const o = JSON.parse(localStorage.getItem("rbkings_orders") || "[]");
      setOrders((curr) => {
        const newOnes = o.filter((x) => !lastIds.has(x.id));
        if (newOnes.length > 0 && curr.length > 0) playChime();
        return o;
      });
      setLastIds(new Set(o.map((x) => x.id)));
    };
    load();
    const t = setInterval(load, 5e3);
    return () => clearInterval(t);
  }, [lastIds]);
  const update = (id, status) => {
    const next = orders.map((o) => o.id === id ? {
      ...o,
      status
    } : o);
    setOrders(next);
    localStorage.setItem("rbkings_orders", JSON.stringify(next));
  };
  const clearAll = () => {
    if (!confirm("Effacer toutes les commandes ?")) return;
    localStorage.setItem("rbkings_orders", "[]");
    setOrders([]);
  };
  const pending = orders.filter((o) => o.status === "pending").length;
  const totalSales = orders.reduce((s, o) => s + o.total, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: {
    background: "#FAF5E4"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between px-6 py-4", style: {
      background: "#FFF8ED",
      borderBottom: "2px solid #D4A017"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-6 w-6", style: {
          color: "#D4A017"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-display", style: {
          fontSize: "1.2rem"
        }, children: "Réception" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: clearAll, className: "btn-outline-gold", style: {
        padding: "0.4rem 0.9rem",
        fontSize: "0.7rem"
      }, children: "Réinitialiser" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 px-6 py-5", children: [{
      label: "Commandes",
      value: orders.length
    }, {
      label: "En attente",
      value: pending
    }, {
      label: "Total ventes",
      value: fmtPrice(totalSales)
    }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-royal p-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "t-num", style: {
        color: "#D4A017",
        fontSize: "2rem"
      }, children: s.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase", style: {
        letterSpacing: "0.2em",
        color: "#8A7A5E",
        fontFamily: "Space Grotesk"
      }, children: s.label })
    ] }, s.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-10", children: orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic py-20 text-center", style: {
      color: "#8A7A5E",
      fontSize: "1.2rem"
    }, children: "Aucune commande pour le moment" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 md:grid-cols-2 lg:grid-cols-3", children: orders.map((o) => {
      const meta = STATUS_META[o.status];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-royal p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "t-num", style: {
            color: "#D4A017",
            fontSize: "2rem"
          }, children: [
            "TABLE ",
            o.table
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs", style: {
            fontFamily: "Space Grotesk"
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
              width: 9,
              height: 9,
              background: meta.dot,
              borderRadius: 99,
              display: "inline-block"
            } }),
            meta.label
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
          fontFamily: "Space Grotesk",
          fontWeight: 600,
          color: "#0D0D0D"
        }, children: o.customer }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "t-editorial mt-2 space-y-0.5", style: {
          color: "#2D2D2D"
        }, children: o.items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          i.qty,
          " × ",
          i.name
        ] }, i.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "t-num mt-3", style: {
          color: "#D4A017",
          fontSize: "1.5rem"
        }, children: fmtPrice(o.total) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs", style: {
          fontFamily: "Space Grotesk",
          fontWeight: 300,
          color: "#8A7A5E"
        }, children: new Date(o.ts).toLocaleString("fr-FR") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
          o.status !== "confirmed" && o.status !== "served" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => update(o.id, "confirmed"), className: "rounded border px-3 py-1.5 text-xs", style: {
            borderColor: "#3B82F6",
            color: "#3B82F6",
            fontFamily: "Space Grotesk",
            fontWeight: 600
          }, children: "Confirmer" }),
          o.status !== "served" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => update(o.id, "served"), className: "rounded border px-3 py-1.5 text-xs", style: {
            borderColor: "#10B981",
            color: "#10B981",
            fontFamily: "Space Grotesk",
            fontWeight: 600
          }, children: "Servi" })
        ] })
      ] }, o.id);
    }) }) })
  ] });
}
const SplitComponent = () => /* @__PURE__ */ jsxRuntimeExports.jsx(PinGuard, { pin: "9999", label: "Espace Réception", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReceptionDash, {}) });
export {
  SplitComponent as component
};

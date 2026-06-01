import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { R as Route, C as CATEGORIES, f as fmtPrice } from "./router-DXvGZrqJ.mjs";
import { u as useMenu } from "./menu-store-Bq3RdhKM.mjs";
import { h as Crown, S as ShoppingBag, b as Check } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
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
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function TablePage() {
  const {
    tableNumber
  } = Route.useParams();
  const menu = useMenu();
  const [cat, setCat] = reactExports.useState("tout");
  const [cart, setCart] = reactExports.useState({});
  const [name, setName] = reactExports.useState("");
  const [sent, setSent] = reactExports.useState(false);
  const items = cat === "tout" ? menu : menu.filter((m) => m.category === cat);
  const cartItems = menu.filter((m) => cart[m.id]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = cartItems.reduce((s, i) => s + i.price * cart[i.id], 0);
  const add = (id) => setCart((c) => ({
    ...c,
    [id]: (c[id] || 0) + 1
  }));
  const sub = (id) => setCart((c) => {
    const v = (c[id] || 0) - 1;
    const n = {
      ...c
    };
    if (v <= 0) delete n[id];
    else n[id] = v;
    return n;
  });
  const submit = () => {
    if (cartItems.length === 0) return;
    const order = {
      id: `o-${Date.now()}`,
      table: tableNumber,
      items: cartItems.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        qty: cart[i.id]
      })),
      total,
      customer: name || "Anonyme",
      ts: Date.now(),
      status: "pending"
    };
    const prev = JSON.parse(localStorage.getItem("rbkings_orders") || "[]");
    localStorage.setItem("rbkings_orders", JSON.stringify([order, ...prev]));
    setSent(true);
    setCart({});
  };
  if (sent) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center px-6 text-center", style: {
      background: "#FAF5E4"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "mx-auto mb-5 h-14 w-14", style: {
        color: "#D4A017"
      }, strokeWidth: 1.4 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h-serif", style: {
        fontSize: "2.4rem"
      }, children: "Commande envoyée !" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "t-italic mt-3", style: {
        color: "#2D2D2D",
        fontSize: "1.2rem"
      }, children: [
        "Votre commande pour la Table ",
        tableNumber,
        " a été transmise à la réception."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSent(false), className: "btn-outline-gold mt-8", children: "Nouvelle commande" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: {
    background: "#FAF5E4",
    paddingBottom: 120
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "px-5 pt-8 pb-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-5 w-5", style: {
          color: "#D4A017"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-display", style: {
          fontSize: "1.1rem"
        }, children: "R&B Kings" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-3", style: {
        width: 60,
        height: 2,
        background: "#D4A017"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "t-num mt-5", style: {
        color: "#D4A017",
        fontSize: "3.6rem",
        letterSpacing: "0.15em"
      }, children: [
        "Table ",
        tableNumber
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 flex gap-2 overflow-x-auto pb-2", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(c.id), className: "whitespace-nowrap rounded-full px-4 py-1.5 text-sm", style: {
        background: cat === c.id ? "#D4A017" : "transparent",
        color: cat === c.id ? "#0D0D0D" : "#2D2D2D",
        border: "1px solid #D4A017",
        fontFamily: cat === c.id ? "Bebas Neue" : "Space Grotesk",
        fontWeight: 500,
        letterSpacing: cat === c.id ? "0.15em" : "0.04em"
      }, children: c.label }, c.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto grid max-w-3xl gap-3", children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { layout: true, className: "flex items-center gap-4 rounded-xl p-3", style: {
        background: "#FFF8ED",
        border: "1px solid rgba(212,160,23,0.3)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.image, alt: it.name, className: "h-20 w-20 rounded-lg object-cover", loading: "lazy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "t-editorial", style: {
            fontSize: "1.15rem",
            fontWeight: 600,
            color: "#0D0D0D"
          }, children: it.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "t-num", style: {
            color: "#D4A017",
            fontSize: "1.2rem"
          }, children: fmtPrice(it.price) })
        ] }),
        cart[it.id] ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => sub(it.id), className: "h-8 w-8 rounded-full border", style: {
            borderColor: "#D4A017"
          }, children: "−" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-num", style: {
            minWidth: 24,
            textAlign: "center",
            color: "#0D0D0D",
            fontSize: "1.2rem"
          }, children: cart[it.id] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => add(it.id), className: "h-8 w-8 rounded-full", style: {
            background: "#D4A017",
            color: "#0D0D0D"
          }, children: "+" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => add(it.id), className: "btn-outline-gold", style: {
          padding: "0.5rem 1rem"
        }, children: "+" })
      ] }, it.id)) })
    ] }),
    count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-0 left-0 right-0 z-40 px-5 py-4", style: {
      background: "#FAF5E4",
      borderTop: "2px solid #D4A017",
      boxShadow: "0 -10px 30px -10px rgba(184,134,11,0.4)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-3xl items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Votre nom", className: "input-material flex-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs", style: {
          color: "#8A7A5E",
          fontFamily: "Space Grotesk"
        }, children: [
          count,
          " articles"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "t-num", style: {
          color: "#D4A017",
          fontSize: "1.5rem"
        }, children: fmtPrice(total) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: submit, className: "btn-dark", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-4 w-4" }),
        " Envoyer"
      ] })
    ] }) }),
    count === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-6 right-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full p-3", style: {
      background: "#0D0D0D",
      color: "#D4A017"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-5 w-5" }) }) })
  ] });
}
export {
  TablePage as component
};

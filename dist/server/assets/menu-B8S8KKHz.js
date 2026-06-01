import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { Plus, ShoppingBag } from "lucide-react";
import { G as GoldDivider } from "./Ornaments-DGME6i_m.js";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { f as fmtPrice, c as cartStore, M as MENU, C as CATEGORIES, u as useCart } from "./router-C7jSX37S.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
function MenuCard({ item, index = 0 }) {
  return /* @__PURE__ */ jsxs(
    motion.article,
    {
      initial: { opacity: 0, y: 40 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.2 },
      transition: { duration: 0.55, delay: index % 6 * 0.08, ease: [0.22, 1, 0.36, 1] },
      className: "card-royal flex flex-col overflow-hidden",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "zoom-img-wrap", style: { height: 200 }, children: [
          /* @__PURE__ */ jsx("img", { src: item.image, alt: item.name, loading: "lazy", className: "h-full w-full object-cover" }),
          item.badge && /* @__PURE__ */ jsx("span", { className: "badge-gold absolute left-3 top-3", style: { position: "absolute" }, children: item.badge }),
          /* @__PURE__ */ jsx("div", { className: "zoom-img-caption", children: item.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col p-5", children: [
          /* @__PURE__ */ jsx("h3", { className: "t-editorial", style: { fontWeight: 600, fontSize: "1.4rem", color: "#0D0D0D" }, children: item.name }),
          /* @__PURE__ */ jsx(
            "p",
            {
              className: "mt-1 line-clamp-2 text-sm",
              style: { fontFamily: "Space Grotesk", fontWeight: 300, color: "#8A7A5E" },
              children: item.description
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-end justify-between", children: [
            /* @__PURE__ */ jsx("span", { className: "t-num", style: { fontSize: "1.8rem", color: "#D4A017" }, children: fmtPrice(item.price) }),
            /* @__PURE__ */ jsxs("button", { onClick: () => cartStore.add(item), className: "btn-outline-gold inline-flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsx(Plus, { className: "h-3.5 w-3.5" }),
              " Ajouter"
            ] })
          ] })
        ] })
      ]
    }
  );
}
function MenuGrid() {
  const [cat, setCat] = useState("tout");
  const items = cat === "tout" ? MENU : MENU.filter((i) => i.category === cat);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "mb-10 flex flex-wrap justify-center gap-3", children: CATEGORIES.map((c) => {
      const active = cat === c.id;
      return /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setCat(c.id),
          className: "relative rounded-full px-5 py-2",
          style: {
            fontFamily: active ? "Bebas Neue" : "Space Grotesk",
            fontWeight: 500,
            letterSpacing: active ? "0.18em" : "0.05em",
            fontSize: active ? "1rem" : "0.85rem",
            background: active ? "#D4A017" : "transparent",
            color: active ? "#0D0D0D" : "#2D2D2D",
            border: "1px solid #D4A017",
            transition: "all 0.25s ease"
          },
          children: c.label
        },
        c.id
      );
    }) }),
    /* @__PURE__ */ jsx(motion.div, { layout: true, className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: /* @__PURE__ */ jsx(AnimatePresence, { mode: "popLayout", children: items.map((it, i) => /* @__PURE__ */ jsx(MenuCard, { item: it, index: i }, it.id)) }) })
  ] });
}
function MenuPage() {
  const {
    items
  } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);
  return /* @__PURE__ */ jsxs("div", { className: "px-5 pt-14 pb-24", style: {
    background: "#FAF5E4",
    minHeight: "70vh"
  }, children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl", children: [
      /* @__PURE__ */ jsxs("header", { className: "mb-14 text-center", children: [
        /* @__PURE__ */ jsx("h1", { className: "h-serif", style: {
          fontSize: "clamp(2.4rem, 5vw, 3.8rem)"
        }, children: "Notre Menu Royal" }),
        /* @__PURE__ */ jsx("p", { className: "t-italic mt-2", style: {
          color: "#D4A017",
          fontSize: "1.2rem"
        }, children: "Chaque plat, une expérience de roi" }),
        /* @__PURE__ */ jsx("div", { className: "mt-5 flex justify-center", children: /* @__PURE__ */ jsx(GoldDivider, {}) })
      ] }),
      /* @__PURE__ */ jsx(MenuGrid, {})
    ] }),
    count > 0 && /* @__PURE__ */ jsxs("button", { onClick: () => cartStore.setOpen(true), className: "btn-dark fixed bottom-6 right-6 z-40 shadow-lg", style: {
      borderRadius: 999,
      padding: "1rem 1.5rem"
    }, children: [
      /* @__PURE__ */ jsx(ShoppingBag, { className: "h-4 w-4" }),
      " Panier (",
      count,
      ")"
    ] })
  ] });
}
export {
  MenuPage as component
};

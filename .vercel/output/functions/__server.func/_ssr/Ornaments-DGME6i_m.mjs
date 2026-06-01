import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { h as Crown } from "../_libs/lucide-react.mjs";
const phrases = [
  "Fried Rice Royal",
  "Tilapia Braisée",
  "Lomé Togo",
  "Royauté Urban",
  "Nouveau Décor 2025",
  "R&B Kings"
];
function MarqueeStrip() {
  const items = [...phrases, ...phrases];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "overflow-hidden py-4",
      style: { background: "#0D0D0D", borderTop: "1px solid rgba(212,160,23,0.5)", borderBottom: "1px solid rgba(212,160,23,0.5)" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "marquee-track", children: items.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-num", style: { color: "#F0C842", fontSize: "1.2rem", letterSpacing: "0.2em" }, children: p }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4", style: { color: "#D4A017" } })
      ] }, i)) })
    }
  );
}
function GoldDivider({ center = true }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { width: 0 },
      whileInView: { width: 60 },
      viewport: { once: true },
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      style: { height: 3, background: "#D4A017", margin: center ? "0 auto" : void 0 }
    }
  );
}
function SectionTitle({ children, kicker }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}),
    kicker && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "t-num mt-4", style: { color: "#D4A017", fontSize: "0.95rem", letterSpacing: "0.25em" }, children: kicker }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.h2,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        className: "h-serif mt-3",
        style: { fontSize: "clamp(2rem, 4vw, 3.2rem)" },
        children
      }
    )
  ] });
}
export {
  GoldDivider as G,
  MarqueeStrip as M,
  SectionTitle as S
};

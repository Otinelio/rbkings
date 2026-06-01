import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { G as GoldDivider, S as SectionTitle } from "./Ornaments-DGME6i_m.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { h as Crown, p as Utensils, H as Heart, n as Sparkles } from "../_libs/lucide-react.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
    background: "#FAF5E4"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-5 pt-14 pb-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h-display", style: {
        fontSize: "clamp(2.6rem, 6vw, 5rem)",
        fontWeight: 900
      }, children: "Notre Histoire" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-5", style: {
        color: "#2D2D2D",
        fontSize: "1.2rem"
      }, children: "De Adidoadin à la couronne urbaine" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        x: -30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.7
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1100&q=80", alt: "Intérieur R&B Kings", loading: "lazy", className: "w-full rounded-xl", style: {
        transform: "rotate(-1deg)",
        boxShadow: "0 30px 60px -30px rgba(184,134,11,0.5)"
      } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: 30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.7,
        delay: 0.15
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif", style: {
          fontSize: "clamp(2rem, 3.6vw, 2.8rem)"
        }, children: "Royauté Urban, depuis Lomé" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5", style: {
          fontFamily: "Space Grotesk",
          color: "#2D2D2D",
          lineHeight: 1.8
        }, children: "R&B Kings est né à Adidoadin, derrière le Supermarché Ramco, sur le petit pavé qui mène à l'Université FIMAC. Une adresse de quartier, devenue un repère royal pour ceux qui cherchent à la fois la chaleur d'une cuisine soignée et l'énergie urbaine de Lomé." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4", style: {
          fontFamily: "Space Grotesk",
          color: "#2D2D2D",
          lineHeight: 1.8
        }, children: "En 2025, la maison a fait peau neuve : nouveau décor, lumière chaude, accents dorés, service plus précis. La vision n'a pas changé — offrir à chaque client une expérience royale, sans façon. Du Fried Rice Royal au Tilapia Braisée, chaque plat porte la couronne." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-5 py-20 text-center", style: {
      background: "#F2E8D0",
      position: "relative",
      overflow: "hidden"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "pointer-events-none absolute", style: {
        color: "#D4A017",
        opacity: 0.12,
        width: 400,
        height: "auto",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)"
      }, strokeWidth: 0.8 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-editorial relative mx-auto max-w-3xl italic", style: {
        fontSize: "clamp(1.6rem, 3vw, 2.5rem)",
        color: "#0D0D0D",
        lineHeight: 1.4
      }, children: "« Une couronne ne se mérite pas. Elle se goûte. »" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { kicker: "Nos valeurs", children: "Trois principes de la maison" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: [{
        icon: Utensils,
        title: "Saveur d'abord",
        desc: "Des produits frais, des épices maîtrisées, une cuisine qui respecte chaque ingrédient."
      }, {
        icon: Heart,
        title: "Service de roi",
        desc: "Une attention sincère, un accueil chaleureux, un cadre soigné pour chaque visite."
      }, {
        icon: Sparkles,
        title: "Énergie urbaine",
        desc: "L'âme de Lomé, sa musique, son tempo. Un lieu où l'on revient pour vibrer."
      }].map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 40
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.5,
        delay: i * 0.12
      }, className: "card-royal p-7", style: {
        borderTop: "3px solid #D4A017"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(v.icon, { className: "mb-4 h-8 w-8", style: {
          color: "#D4A017"
        }, strokeWidth: 1.6 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h-serif", style: {
          fontSize: "1.4rem"
        }, children: v.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", style: {
          fontFamily: "Space Grotesk",
          color: "#8A7A5E",
          lineHeight: 1.7
        }, children: v.desc })
      ] }, i)) })
    ] }) })
  ] });
}
export {
  AboutPage as component
};

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { G as GoldDivider } from "./Ornaments-DGME6i_m.mjs";
import { W as WHATSAPP } from "./router-DXvGZrqJ.mjs";
import { h as Crown, C as CalendarDays, g as Clock3, U as Users } from "../_libs/lucide-react.mjs";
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
const TIMES = ["11:00", "12:00", "13:00", "14:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
const GUESTS = [1, 2, 3, 4, 5, 6];
const TITLE = "Réservez";
function ReservePage() {
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [date, setDate] = reactExports.useState("");
  const [time, setTime] = reactExports.useState("19:00");
  const [guests, setGuests] = reactExports.useState(2);
  const [reqs, setReqs] = reactExports.useState("");
  const submit = (e) => {
    e.preventDefault();
    const txt = `Bonjour R&B Kings,
Je souhaite réserver une table.

Nom : ${name}
Téléphone : ${phone}
Date : ${date}
Heure : ${time}
Nombre de personnes : ${guests}
Demandes spéciales : ${reqs || "Aucune"}

Merci de confirmer.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`, "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
    background: "#FAF5E4"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-5 pt-14 pb-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "mx-auto mb-4 h-9 w-9", style: {
        color: "#D4A017"
      }, strokeWidth: 1.4 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "h-display", style: {
        fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
        fontWeight: 900
      }, children: [
        TITLE.split("").map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { initial: {
          opacity: 0,
          y: 40
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: i * 0.05,
          duration: 0.5
        }, style: {
          display: "inline-block"
        }, children: c }, i)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: " votre table" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-4", style: {
        color: "#2D2D2D",
        fontSize: "1.15rem"
      }, children: "Une expérience royale, sur réservation" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 pb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "mx-auto max-w-2xl p-8 md:p-10", style: {
      background: "#FFF8ED",
      borderLeft: "4px solid #D4A017",
      borderRadius: "1rem",
      boxShadow: "0 25px 50px -30px rgba(184,134,11,0.45)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: "Nom complet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-material mt-1", value: name, onChange: (e) => setName(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: "Téléphone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-material mt-1", type: "tel", value: phone, onChange: (e) => setPhone(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "mr-1 inline h-4 w-4" }),
            " Date"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "input-material mt-1", type: "date", value: date, onChange: (e) => setDate(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock3, { className: "mr-1 inline h-4 w-4" }),
            " Heure"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: TIMES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setTime(t), className: "rounded-full px-3 py-1.5 text-sm", style: {
            background: time === t ? "#D4A017" : "transparent",
            color: time === t ? "#0D0D0D" : "#2D2D2D",
            border: "1px solid #D4A017",
            fontFamily: "Space Grotesk",
            fontWeight: 500
          }, children: t }, t)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "mr-1 inline h-4 w-4" }),
            " Personnes"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: GUESTS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setGuests(g), className: "t-num rounded-full px-4 py-1.5", style: {
            background: guests === g ? "#0D0D0D" : "transparent",
            color: guests === g ? "#FAF5E4" : "#0D0D0D",
            border: "1px solid #0D0D0D",
            fontSize: "1rem",
            letterSpacing: "0.1em"
          }, children: [
            g,
            g === 6 ? "+" : ""
          ] }, g)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: "Demandes spéciales" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, className: "input-material mt-1", value: reqs, onChange: (e) => setReqs(e.target.value), placeholder: "Allergies, occasion spéciale..." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn-gold mt-8 w-full justify-center", style: {
        fontFamily: "Bebas Neue",
        letterSpacing: "0.2em",
        fontSize: "1rem"
      }, children: "Confirmer via WhatsApp" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto grid max-w-5xl gap-5 md:grid-cols-3", children: [{
      icon: CalendarDays,
      title: "Réservez tôt",
      desc: "Les soirs de week-end sont chargés. Réservez 24h à l'avance."
    }, {
      icon: Users,
      title: "Groupes 7+",
      desc: "Pour les grandes tablées, contactez-nous directement via WhatsApp."
    }, {
      icon: Crown,
      title: "Occasions spéciales",
      desc: "Précisez l'événement, nous mettons la couronne."
    }].map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl p-6", style: {
      background: "#F2E8D0"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: "mb-3 h-6 w-6", style: {
        color: "#D4A017"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h-serif", style: {
        fontSize: "1.2rem"
      }, children: t.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm", style: {
        fontFamily: "Space Grotesk",
        color: "#2D2D2D"
      }, children: t.desc })
    ] }, i)) }) })
  ] });
}
export {
  ReservePage as component
};

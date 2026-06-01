import { jsxs, jsx } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { useState } from "react";
import { Crown, CalendarDays, Clock3, Users } from "lucide-react";
import { G as GoldDivider } from "./Ornaments-DGME6i_m.js";
import { W as WHATSAPP } from "./router-C7jSX37S.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
const TIMES = ["11:00", "12:00", "13:00", "14:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
const GUESTS = [1, 2, 3, 4, 5, 6];
const TITLE = "Réservez";
function ReservePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [reqs, setReqs] = useState("");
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
  return /* @__PURE__ */ jsxs("div", { style: {
    background: "#FAF5E4"
  }, children: [
    /* @__PURE__ */ jsxs("section", { className: "px-5 pt-14 pb-8 text-center", children: [
      /* @__PURE__ */ jsx(Crown, { className: "mx-auto mb-4 h-9 w-9", style: {
        color: "#D4A017"
      }, strokeWidth: 1.4 }),
      /* @__PURE__ */ jsxs("h1", { className: "h-display", style: {
        fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
        fontWeight: 900
      }, children: [
        TITLE.split("").map((c, i) => /* @__PURE__ */ jsx(motion.span, { initial: {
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
        /* @__PURE__ */ jsx("span", { children: " votre table" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-5 flex justify-center", children: /* @__PURE__ */ jsx(GoldDivider, {}) }),
      /* @__PURE__ */ jsx("p", { className: "t-italic mt-4", style: {
        color: "#2D2D2D",
        fontSize: "1.15rem"
      }, children: "Une expérience royale, sur réservation" })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "px-5 pb-16", children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "mx-auto max-w-2xl p-8 md:p-10", style: {
      background: "#FFF8ED",
      borderLeft: "4px solid #D4A017",
      borderRadius: "1rem",
      boxShadow: "0 25px 50px -30px rgba(184,134,11,0.45)"
    }, children: [
      /* @__PURE__ */ jsxs("div", { className: "grid gap-6 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsx("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: "Nom complet" }),
          /* @__PURE__ */ jsx("input", { className: "input-material mt-1", value: name, onChange: (e) => setName(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: "Téléphone" }),
          /* @__PURE__ */ jsx("input", { className: "input-material mt-1", type: "tel", value: phone, onChange: (e) => setPhone(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: [
            /* @__PURE__ */ jsx(CalendarDays, { className: "mr-1 inline h-4 w-4" }),
            " Date"
          ] }),
          /* @__PURE__ */ jsx("input", { className: "input-material mt-1", type: "date", value: date, onChange: (e) => setDate(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxs("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: [
            /* @__PURE__ */ jsx(Clock3, { className: "mr-1 inline h-4 w-4" }),
            " Heure"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: TIMES.map((t) => /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setTime(t), className: "rounded-full px-3 py-1.5 text-sm", style: {
            background: time === t ? "#D4A017" : "transparent",
            color: time === t ? "#0D0D0D" : "#2D2D2D",
            border: "1px solid #D4A017",
            fontFamily: "Space Grotesk",
            fontWeight: 500
          }, children: t }, t)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxs("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: [
            /* @__PURE__ */ jsx(Users, { className: "mr-1 inline h-4 w-4" }),
            " Personnes"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: GUESTS.map((g) => /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => setGuests(g), className: "t-num rounded-full px-4 py-1.5", style: {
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
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsx("label", { className: "t-num block", style: {
            color: "#D4A017",
            fontSize: "0.9rem",
            letterSpacing: "0.2em"
          }, children: "Demandes spéciales" }),
          /* @__PURE__ */ jsx("textarea", { rows: 3, className: "input-material mt-1", value: reqs, onChange: (e) => setReqs(e.target.value), placeholder: "Allergies, occasion spéciale..." })
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-gold mt-8 w-full justify-center", style: {
        fontFamily: "Bebas Neue",
        letterSpacing: "0.2em",
        fontSize: "1rem"
      }, children: "Confirmer via WhatsApp" })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "px-5 pb-20", children: /* @__PURE__ */ jsx("div", { className: "mx-auto grid max-w-5xl gap-5 md:grid-cols-3", children: [{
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
    }].map((t, i) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl p-6", style: {
      background: "#F2E8D0"
    }, children: [
      /* @__PURE__ */ jsx(t.icon, { className: "mb-3 h-6 w-6", style: {
        color: "#D4A017"
      } }),
      /* @__PURE__ */ jsx("h3", { className: "h-serif", style: {
        fontSize: "1.2rem"
      }, children: t.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm", style: {
        fontFamily: "Space Grotesk",
        color: "#2D2D2D"
      }, children: t.desc })
    ] }, i)) }) })
  ] });
}
export {
  ReservePage as component
};

import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Crown, MapPin, Clock, Phone, MessageCircle, Instagram } from "lucide-react";
import { G as GoldDivider } from "./Ornaments-DGME6i_m.js";
import { W as WHATSAPP } from "./router-C7jSX37S.js";
import "framer-motion";
import "@tanstack/react-query";
import "@tanstack/react-router";
function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const send = (e) => {
    e.preventDefault();
    const text = `Bonjour R&B Kings,

Nom : ${name}
Téléphone : ${phone}

Message :
${msg}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
  };
  return /* @__PURE__ */ jsxs("div", { style: {
    background: "#FAF5E4"
  }, children: [
    /* @__PURE__ */ jsxs("section", { className: "px-5 pt-14 pb-10 text-center", children: [
      /* @__PURE__ */ jsx("h1", { className: "h-serif", style: {
        fontSize: "clamp(2.4rem, 5vw, 3.8rem)"
      }, children: "Nous Trouver" }),
      /* @__PURE__ */ jsx("p", { className: "t-italic mt-2", style: {
        color: "#D4A017",
        fontSize: "1.2rem"
      }, children: "À Adidoadin, Lomé" }),
      /* @__PURE__ */ jsx("div", { className: "mt-5 flex justify-center", children: /* @__PURE__ */ jsx(GoldDivider, {}) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "px-5 pb-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-6xl gap-7 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "card-royal p-7", children: [
        /* @__PURE__ */ jsx(Crown, { className: "mb-4 h-8 w-8", style: {
          color: "#D4A017"
        } }),
        /* @__PURE__ */ jsx("h2", { className: "h-serif", style: {
          fontSize: "1.7rem"
        }, children: "R&B Kings" }),
        /* @__PURE__ */ jsxs("ul", { className: "mt-6 space-y-4", style: {
          fontFamily: "Space Grotesk",
          color: "#2D2D2D"
        }, children: [
          /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "mt-0.5 h-5 w-5 flex-shrink-0", style: {
              color: "#D4A017"
            } }),
            " Adidoadin, derrière Supermarché Ramco, sur le petit pavé vers l'Université FIMAC, Lomé, Togo"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(Clock, { className: "h-5 w-5", style: {
              color: "#D4A017"
            } }),
            " Tous les jours · 11h00 – 23h00"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(Phone, { className: "h-5 w-5", style: {
              color: "#D4A017"
            } }),
            " ",
            /* @__PURE__ */ jsx("a", { href: "tel:+22890758686", children: "+228 90 75 86 86" })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(MessageCircle, { className: "h-5 w-5", style: {
              color: "#D4A017"
            } }),
            " ",
            /* @__PURE__ */ jsx("a", { href: `https://wa.me/${WHATSAPP}`, target: "_blank", rel: "noreferrer", children: "WhatsApp direct" })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(Instagram, { className: "h-5 w-5", style: {
              color: "#D4A017"
            } }),
            " @r.b_kings · TikTok @r.bkings"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-xl", style: {
        boxShadow: "0 20px 50px -30px rgba(184,134,11,0.5)"
      }, children: /* @__PURE__ */ jsx("iframe", { title: "Carte", src: "https://maps.google.com/maps?q=Lome%20Adidoadin&t=&z=15&ie=UTF8&iwloc=&output=embed", width: "100%", height: "100%", style: {
        border: 0,
        minHeight: 420
      }, loading: "lazy" }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "px-5 pb-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl p-8 md:p-10", style: {
      background: "rgba(255,248,237,0.7)",
      backdropFilter: "blur(6px)",
      border: "1px solid rgba(212,160,23,0.35)",
      borderRadius: "1rem",
      boxShadow: "0 20px 50px -30px rgba(184,134,11,0.4)"
    }, children: [
      /* @__PURE__ */ jsx("h2", { className: "h-serif text-center", style: {
        fontSize: "1.8rem"
      }, children: "Envoyez-nous un message" }),
      /* @__PURE__ */ jsxs("form", { onSubmit: send, className: "mt-7 space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-widest", style: {
            fontFamily: "Space Grotesk",
            fontWeight: 500,
            color: "#2D2D2D",
            letterSpacing: "0.15em"
          }, children: "Nom" }),
          /* @__PURE__ */ jsx("input", { value: name, onChange: (e) => setName(e.target.value), required: true, className: "input-material mt-1" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-widest", style: {
            fontFamily: "Space Grotesk",
            fontWeight: 500,
            color: "#2D2D2D",
            letterSpacing: "0.15em"
          }, children: "Téléphone" }),
          /* @__PURE__ */ jsx("input", { value: phone, onChange: (e) => setPhone(e.target.value), required: true, className: "input-material mt-1" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "block text-xs uppercase tracking-widest", style: {
            fontFamily: "Space Grotesk",
            fontWeight: 500,
            color: "#2D2D2D",
            letterSpacing: "0.15em"
          }, children: "Message" }),
          /* @__PURE__ */ jsx("textarea", { value: msg, onChange: (e) => setMsg(e.target.value), required: true, rows: 4, className: "input-material mt-1" })
        ] }),
        /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-dark w-full justify-center", style: {
          fontFamily: "Bebas Neue",
          letterSpacing: "0.2em",
          fontSize: "1rem"
        }, children: "Envoyer via WhatsApp" })
      ] })
    ] }) })
  ] });
}
export {
  ContactPage as component
};

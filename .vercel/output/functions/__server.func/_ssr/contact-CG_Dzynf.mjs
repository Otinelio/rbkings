import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { G as GoldDivider } from "./Ornaments-DGME6i_m.mjs";
import { W as WHATSAPP } from "./router-DXvGZrqJ.mjs";
import { h as Crown, M as MapPin, f as Clock, l as Phone, j as MessageCircle, I as Instagram } from "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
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
function ContactPage() {
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [msg, setMsg] = reactExports.useState("");
  const send = (e) => {
    e.preventDefault();
    const text = `Bonjour R&B Kings,

Nom : ${name}
Téléphone : ${phone}

Message :
${msg}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
    background: "#FAF5E4"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-5 pt-14 pb-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h-serif", style: {
        fontSize: "clamp(2.4rem, 5vw, 3.8rem)"
      }, children: "Nous Trouver" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-2", style: {
        color: "#D4A017",
        fontSize: "1.2rem"
      }, children: "À Adidoadin, Lomé" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-6xl gap-7 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-royal p-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "mb-4 h-8 w-8", style: {
          color: "#D4A017"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif", style: {
          fontSize: "1.7rem"
        }, children: "R&B Kings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-6 space-y-4", style: {
          fontFamily: "Space Grotesk",
          color: "#2D2D2D"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "mt-0.5 h-5 w-5 flex-shrink-0", style: {
              color: "#D4A017"
            } }),
            " Adidoadin, derrière Supermarché Ramco, sur le petit pavé vers l'Université FIMAC, Lomé, Togo"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5", style: {
              color: "#D4A017"
            } }),
            " Tous les jours · 11h00 – 23h00"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-5 w-5", style: {
              color: "#D4A017"
            } }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:+22890758686", children: "+228 90 75 86 86" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5", style: {
              color: "#D4A017"
            } }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `https://wa.me/${WHATSAPP}`, target: "_blank", rel: "noreferrer", children: "WhatsApp direct" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "h-5 w-5", style: {
              color: "#D4A017"
            } }),
            " @r.b_kings · TikTok @r.bkings"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl", style: {
        boxShadow: "0 20px 50px -30px rgba(184,134,11,0.5)"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Carte", src: "https://maps.google.com/maps?q=Lome%20Adidoadin&t=&z=15&ie=UTF8&iwloc=&output=embed", width: "100%", height: "100%", style: {
        border: 0,
        minHeight: 420
      }, loading: "lazy" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl p-8 md:p-10", style: {
      background: "rgba(255,248,237,0.7)",
      backdropFilter: "blur(6px)",
      border: "1px solid rgba(212,160,23,0.35)",
      borderRadius: "1rem",
      boxShadow: "0 20px 50px -30px rgba(184,134,11,0.4)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif text-center", style: {
        fontSize: "1.8rem"
      }, children: "Envoyez-nous un message" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: send, className: "mt-7 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs uppercase tracking-widest", style: {
            fontFamily: "Space Grotesk",
            fontWeight: 500,
            color: "#2D2D2D",
            letterSpacing: "0.15em"
          }, children: "Nom" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), required: true, className: "input-material mt-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs uppercase tracking-widest", style: {
            fontFamily: "Space Grotesk",
            fontWeight: 500,
            color: "#2D2D2D",
            letterSpacing: "0.15em"
          }, children: "Téléphone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: phone, onChange: (e) => setPhone(e.target.value), required: true, className: "input-material mt-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs uppercase tracking-widest", style: {
            fontFamily: "Space Grotesk",
            fontWeight: 500,
            color: "#2D2D2D",
            letterSpacing: "0.15em"
          }, children: "Message" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: msg, onChange: (e) => setMsg(e.target.value), required: true, rows: 4, className: "input-material mt-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn-dark w-full justify-center", style: {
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

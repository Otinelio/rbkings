import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { G as GoldDivider, M as MarqueeStrip, S as SectionTitle } from "./Ornaments-DGME6i_m.mjs";
import { A as AnimatedCounter, f as fmtPrice, W as WHATSAPP } from "./router-DXvGZrqJ.mjs";
import { a as useSignatures } from "./menu-store-Bq3RdhKM.mjs";
import { h as Crown, c as ChevronDown, o as Star, n as Sparkles, p as Utensils, M as MapPin, l as Phone } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const HERO_TITLE = "R&B Kings";
function HomePage() {
  const signatures = useSignatures();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-[88vh] items-center justify-center overflow-hidden px-5", style: {
      background: "#0D0D0D"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1800&q=80", alt: "", "aria-hidden": true, className: "absolute inset-0 h-full w-full object-cover", style: {
        opacity: 0.95
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
        background: "linear-gradient(180deg, rgba(13,13,13,0.45) 0%, rgba(13,13,13,0.25) 40%, rgba(15,61,46,0.55) 100%)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "float-crown pointer-events-none absolute", style: {
        color: "#D4A017",
        opacity: 0.18,
        width: "min(60vw, 700px)",
        height: "auto",
        top: "5%",
        left: "50%",
        transform: "translateX(-50%)"
      }, strokeWidth: 0.8 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-5xl text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: -8
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.6
        }, className: "t-num mb-6 flex items-center justify-center gap-2", style: {
          color: "#D4A017",
          letterSpacing: "0.3em",
          fontSize: "0.9rem"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-3.5 w-3.5" }),
          " Restaurant · Lomé Togo"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h-display", style: {
          fontSize: "clamp(3rem, 9vw, 7.5rem)",
          fontWeight: 900,
          lineHeight: 1,
          perspective: 800,
          color: "#FAF5E4",
          textShadow: "0 4px 30px rgba(0,0,0,0.55)"
        }, children: HERO_TITLE.split("").map((ch, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { initial: {
          opacity: 0,
          y: 60,
          rotateX: -40
        }, animate: {
          opacity: 1,
          y: 0,
          rotateX: 0
        }, transition: {
          delay: i * 0.06,
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1]
        }, style: {
          display: "inline-block",
          whiteSpace: ch === " " ? "pre" : void 0,
          color: "#FAF5E4"
        }, children: ch }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0
        }, animate: {
          opacity: 1
        }, transition: {
          delay: HERO_TITLE.length * 0.06 + 0.3,
          duration: 0.8
        }, className: "t-italic mt-6", style: {
          fontSize: "clamp(1.1rem, 2vw, 1.6rem)",
          letterSpacing: "0.04em",
          color: "#F7E7C4"
        }, children: "Royauté Urban. Chill. Saveurs." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 12
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: HERO_TITLE.length * 0.06 + 0.5,
          duration: 0.6
        }, className: "mt-10 flex flex-wrap justify-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "btn-gold", children: "Voir le Menu" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "btn-dark", children: "Réserver" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: {
        y: [0, 10, 0]
      }, transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }, className: "absolute bottom-8 left-1/2 z-10 -translate-x-1/2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { style: {
        color: "#D4A017"
      }, className: "h-7 w-7" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MarqueeStrip, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 py-24", style: {
      background: "#FFF8ED"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { kicker: "Pourquoi R&B Kings", children: "Une nouvelle ère royale" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: [{
        icon: Star,
        value: 71,
        suffix: "+",
        label: "Avis Google",
        desc: "Une communauté qui revient pour les saveurs et l'ambiance."
      }, {
        icon: Sparkles,
        value: 2025,
        suffix: "",
        label: "Rénové",
        desc: "Un nouveau décor, une nouvelle énergie, la même couronne."
      }, {
        icon: Utensils,
        value: 12,
        suffix: "+",
        label: "Plats signature",
        desc: "Fried Rice Royal, Tilapia Braisée, Jollof Kings."
      }].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 40
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.55,
        delay: i * 0.12
      }, className: "card-royal p-7 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full", style: {
          background: "#FFF3CC"
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "h-5 w-5", style: {
          color: "#D4A017"
        } }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { to: s.value, suffix: s.suffix }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-serif mb-2", style: {
          fontSize: "1.3rem"
        }, children: s.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: {
          fontFamily: "Space Grotesk",
          color: "#8A7A5E"
        }, children: s.desc })
      ] }, i)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative px-5 py-24 overflow-hidden", style: {
      background: "#0F3D2E"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0", style: {
        background: "radial-gradient(ellipse at top, rgba(212,160,23,0.18) 0%, transparent 60%), radial-gradient(ellipse at bottom right, rgba(180,69,31,0.25) 0%, transparent 55%)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-6xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto", style: {
            height: 3,
            width: 60,
            background: "#F0C842"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "t-num mt-4", style: {
            color: "#F0C842",
            fontSize: "0.95rem",
            letterSpacing: "0.25em"
          }, children: "Spécialités Maison" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif mt-3", style: {
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            color: "#FAF5E4"
          }, children: "Les Plats du Roi" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-7 md:grid-cols-3", children: signatures.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { initial: {
          opacity: 0,
          y: 40
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.55,
          delay: i * 0.12
        }, className: "card-royal overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "zoom-img-wrap relative", style: {
            height: 280
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: d.image, alt: d.name, className: "h-full w-full object-cover", loading: "lazy" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gold absolute left-4 top-4", style: {
              position: "absolute"
            }, children: "SIGNATURE" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "t-editorial", style: {
              fontWeight: 600,
              fontSize: "1.5rem",
              color: "#0D0D0D"
            }, children: d.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-sm", style: {
              color: "#8A7A5E",
              fontFamily: "Space Grotesk"
            }, children: d.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "t-num", style: {
                fontSize: "1.8rem",
                color: "#D4A017"
              }, children: fmtPrice(d.price) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Bonjour R&B Kings, je souhaite commander : ${d.name}`)}`, target: "_blank", rel: "noreferrer", className: "btn-outline-gold", children: "Commander" })
            ] })
          ] })
        ] }, d.id)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative px-5 py-24 overflow-hidden", style: {
      background: "linear-gradient(135deg, #B4451F 0%, #E08B5F 100%)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-12 md:grid-cols-2", children: [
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
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&q=80", alt: "Ambiance R&B Kings", className: "w-full rounded-xl object-cover", style: {
        aspectRatio: "4/5",
        boxShadow: "0 30px 60px -20px rgba(13,13,13,0.55)"
      }, loading: "lazy" }) }),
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
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
          height: 3,
          width: 60,
          background: "#FAF5E4"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif mt-4", style: {
          fontSize: "clamp(2rem, 3.6vw, 3rem)",
          color: "#FAF5E4"
        }, children: "Un cadre, une couronne" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-editorial mt-6 italic", style: {
          fontSize: "1.6rem",
          color: "#FFF3CC",
          lineHeight: 1.4
        }, children: "« Un cadre chill, un service de roi. »" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6", style: {
          fontFamily: "Space Grotesk",
          color: "#FAF5E4",
          lineHeight: 1.7
        }, children: "R&B Kings a fait peau neuve en 2025. Lumière chaude, accents dorés, terrasse posée : tout est pensé pour vivre l'instant comme il se doit. Une royauté urbaine, à Lomé." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-7 space-y-3 text-sm", style: {
          fontFamily: "Space Grotesk",
          color: "#FAF5E4"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { className: "h-4 w-4", style: {
              color: "#F0C842"
            } }),
            " Cuisine signature, ingrédients frais"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4", style: {
              color: "#F0C842"
            } }),
            " Note 3.4★ · 71 avis Google"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4", style: {
              color: "#F0C842"
            } }),
            " Adidoadin, derrière Ramco · Lomé"
          ] })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 py-20 text-center", style: {
      background: "#0D0D0D"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "mx-auto mb-5 h-10 w-10", style: {
        color: "#D4A017"
      }, strokeWidth: 1.4 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "h-serif", style: {
        color: "#FAF5E4",
        fontSize: "clamp(2rem, 4vw, 3rem)"
      }, children: "Réservez Votre Table" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-editorial mt-3 italic", style: {
        color: "#D4A017",
        fontSize: "1.3rem"
      }, children: "Une expérience royale vous attend" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-7", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "btn-gold", children: "Réserver maintenant" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 py-24", style: {
      background: "#FAF5E4"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { kicker: "Nous Trouver", children: "Adidoadin, Lomé" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-7 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl", style: {
          boxShadow: "0 20px 50px -30px rgba(184,134,11,0.45)"
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "R&B Kings Map", src: "https://maps.google.com/maps?q=Lome%20Adidoadin&t=&z=14&ie=UTF8&iwloc=&output=embed", width: "100%", height: "380", style: {
          border: 0
        }, loading: "lazy" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-royal p-7", style: {
          borderLeft: "4px solid #D4A017",
          borderRight: "1px solid rgba(212,160,23,0.35)"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "mb-3 h-7 w-7", style: {
            color: "#D4A017"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "h-serif", style: {
            fontSize: "1.6rem"
          }, children: "R&B Kings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-5 space-y-4", style: {
            fontFamily: "Space Grotesk",
            color: "#2D2D2D"
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "mt-0.5 h-5 w-5", style: {
                color: "#D4A017"
              } }),
              " Adidoadin, derrière Supermarché Ramco, Lomé, Togo"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-5 w-5", style: {
                color: "#D4A017"
              } }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:+22890758686", children: "+228 90 75 86 86" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-5 w-5", style: {
                color: "#D4A017"
              } }),
              " 3.4 / 5 — 71 avis Google"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `https://wa.me/${WHATSAPP}`, target: "_blank", rel: "noreferrer", className: "btn-gold", children: "WhatsApp" }) })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  HomePage as component
};

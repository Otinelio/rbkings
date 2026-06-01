import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useLocation, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, Outlet, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useState, useEffect, useSyncExternalStore } from "react";
import { Crown, Menu, X, MapPin, Phone, MessageCircle, Instagram, Minus, Plus } from "lucide-react";
const appCss = "/assets/styles-CZlp8dQS.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "Histoire" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" }
];
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [location.pathname]);
  return /* @__PURE__ */ jsxs(
    "header",
    {
      className: "sticky top-0 z-50 w-full",
      style: {
        background: "#FAF5E4",
        borderBottom: "1px solid #D4A017",
        boxShadow: scrolled ? "0 8px 28px -20px rgba(184,134,11,0.55)" : "none",
        transition: "box-shadow 0.3s ease"
      },
      children: [
        /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8", children: [
          /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsx(Crown, { className: "h-7 w-7", style: { color: "#D4A017" }, strokeWidth: 1.6 }),
            /* @__PURE__ */ jsx("span", { className: "h-display text-lg md:text-xl", style: { fontWeight: 700 }, children: "R&B Kings" })
          ] }),
          /* @__PURE__ */ jsx("nav", { className: "hidden items-center gap-8 md:flex", children: links.map((l) => /* @__PURE__ */ jsx(
            Link,
            {
              to: l.to,
              className: "nav-link",
              activeProps: { "data-status": "active" },
              activeOptions: { exact: l.to === "/" },
              children: l.label
            },
            l.to
          )) }),
          /* @__PURE__ */ jsx("div", { className: "hidden md:block", children: /* @__PURE__ */ jsx(Link, { to: "/reserve", className: "btn-gold", children: "Réserver" }) }),
          /* @__PURE__ */ jsx(
            "button",
            {
              "aria-label": "Menu",
              className: "md:hidden",
              onClick: () => setOpen(true),
              style: { color: "#0D0D0D" },
              children: /* @__PURE__ */ jsx(Menu, { className: "h-6 w-6" })
            }
          )
        ] }),
        open && /* @__PURE__ */ jsxs("div", { className: "fixed inset-0 z-50 md:hidden", children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "absolute inset-0",
              style: { background: "rgba(13,13,13,0.4)" },
              onClick: () => setOpen(false)
            }
          ),
          /* @__PURE__ */ jsxs(
            "aside",
            {
              className: "absolute right-0 top-0 h-full w-[78%] max-w-xs p-6",
              style: {
                background: "#FAF5E4",
                borderLeft: "1px solid #D4A017",
                animation: "slideInRight 0.3s ease"
              },
              children: [
                /* @__PURE__ */ jsxs("div", { className: "mb-8 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsx(Crown, { className: "h-6 w-6", style: { color: "#D4A017" } }),
                    /* @__PURE__ */ jsx("span", { className: "h-display text-base", style: { fontWeight: 700 }, children: "R&B Kings" })
                  ] }),
                  /* @__PURE__ */ jsx("button", { onClick: () => setOpen(false), "aria-label": "Fermer", children: /* @__PURE__ */ jsx(X, { className: "h-6 w-6", style: { color: "#0D0D0D" } }) })
                ] }),
                /* @__PURE__ */ jsx("ul", { className: "flex flex-col gap-1", children: links.map((l) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                  Link,
                  {
                    to: l.to,
                    className: "block py-3",
                    style: {
                      fontFamily: "Space Grotesk",
                      fontWeight: 500,
                      color: "#2D2D2D",
                      borderBottom: "1px solid rgba(212,160,23,0.3)"
                    },
                    children: l.label
                  }
                ) }, l.to)) }),
                /* @__PURE__ */ jsx(Link, { to: "/reserve", className: "btn-gold mt-6 w-full justify-center", children: "Réserver" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function Footer() {
  return /* @__PURE__ */ jsx(
    "footer",
    {
      style: {
        background: "#0D0D0D",
        color: "#FAF5E4",
        borderTop: "2px solid #D4A017",
        marginTop: "4rem"
      },
      children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 py-14 md:px-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-10 md:grid-cols-3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Crown, { className: "h-7 w-7", style: { color: "#D4A017" } }),
              /* @__PURE__ */ jsx("span", { className: "h-display text-xl", style: { color: "#D4A017", fontWeight: 700 }, children: "R&B Kings" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "t-editorial italic", style: { color: "rgba(250,245,228,0.7)", fontSize: "1.1rem" }, children: "Royauté Urban. Lomé, Togo." })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h4", { className: "h-serif mb-4", style: { color: "#D4A017", fontSize: "1.2rem" }, children: "Liens" }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm", style: { fontFamily: "Space Grotesk" }, children: [
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/menu", style: { color: "rgba(250,245,228,0.85)" }, children: "Menu" }) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/about", style: { color: "rgba(250,245,228,0.85)" }, children: "Histoire" }) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/gallery", style: { color: "rgba(250,245,228,0.85)" }, children: "Galerie" }) }),
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/reserve", style: { color: "rgba(250,245,228,0.85)" }, children: "Réserver" }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h4", { className: "h-serif mb-4", style: { color: "#D4A017", fontSize: "1.2rem" }, children: "Contact" }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-3 text-sm", style: { fontFamily: "Space Grotesk", color: "rgba(250,245,228,0.85)" }, children: [
              /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ jsx(MapPin, { className: "mt-0.5 h-4 w-4", style: { color: "#D4A017" } }),
                " Adidoadin, derrière Ramco, Lomé"
              ] }),
              /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(Phone, { className: "h-4 w-4", style: { color: "#D4A017" } }),
                " +228 90 75 86 86"
              ] }),
              /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(MessageCircle, { className: "h-4 w-4", style: { color: "#D4A017" } }),
                " ",
                /* @__PURE__ */ jsx("a", { href: "https://wa.me/22890758686", children: "WhatsApp" })
              ] }),
              /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(Instagram, { className: "h-4 w-4", style: { color: "#D4A017" } }),
                " @r.b_kings"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: "mt-12 pt-6 text-center",
            style: {
              borderTop: "1px solid rgba(212,160,23,0.25)",
              fontFamily: "Space Grotesk",
              fontWeight: 300,
              fontSize: "0.8rem",
              color: "rgba(250,245,228,0.5)"
            },
            children: [
              "© ",
              (/* @__PURE__ */ new Date()).getFullYear(),
              " R&B Kings — Tous droits réservés"
            ]
          }
        )
      ] })
    }
  );
}
let state = { items: [], open: false };
const listeners = /* @__PURE__ */ new Set();
const notify = () => listeners.forEach((l) => l());
const cartStore = {
  add(it) {
    const existing = state.items.find((i) => i.id === it.id);
    state = existing ? { ...state, items: state.items.map((i) => i.id === it.id ? { ...i, qty: i.qty + 1 } : i) } : { ...state, items: [...state.items, { ...it, qty: 1 }], open: true };
    notify();
  },
  remove(id) {
    state = { ...state, items: state.items.filter((i) => i.id !== id) };
    notify();
  },
  setQty(id, qty) {
    state = {
      ...state,
      items: qty <= 0 ? state.items.filter((i) => i.id !== id) : state.items.map((i) => i.id === id ? { ...i, qty } : i)
    };
    notify();
  },
  clear() {
    state = { ...state, items: [] };
    notify();
  },
  setOpen(o) {
    state = { ...state, open: o };
    notify();
  },
  subscribe(l) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
  get() {
    return state;
  }
};
function useCart() {
  return useSyncExternalStore(cartStore.subscribe, cartStore.get, cartStore.get);
}
const CATEGORIES = [
  { id: "tout", label: "Tout" },
  { id: "riz", label: "Riz & Grains" },
  { id: "poissons", label: "Poissons & Grillades" },
  { id: "volailles", label: "Volailles" },
  { id: "boissons", label: "Boissons" },
  { id: "desserts", label: "Desserts" }
];
const MENU = [
  { id: "fr-royal", name: "Royal Fried Rice", description: "Riz sauté aux épices royales, légumes, œuf", price: 2500, category: "riz", badge: "SIGNATURE", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80" },
  { id: "fr-blanc", name: "Riz Blanc Maison", description: "Riz nature accompagné de sauce", price: 1500, category: "riz", image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800&q=80" },
  { id: "fr-jollof", name: "Riz Jollof Kings", description: "Version rouge épicée signature de la maison", price: 2800, category: "riz", badge: "POPULAIRE", image: "https://images.unsplash.com/photo-1567982047351-76b6f93e38ee?w=800&q=80" },
  { id: "tilapia-braise", name: "Tilapia Braisée Royale", description: "Tilapia entier grillé, sauce tomate épicée, légumes", price: 4500, category: "poissons", badge: "SIGNATURE", image: "https://images.unsplash.com/photo-1535473895227-bdecb20fb157?w=800&q=80" },
  { id: "tilapia-frit", name: "Tilapia Frit Croustillant", description: "Tilapia frit doré, accompagné de plantain", price: 4e3, category: "poissons", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80" },
  { id: "poulet-braise", name: "Poulet Braisé Kings", description: "Demi-poulet grillé, marinade maison", price: 3500, category: "volailles", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&q=80" },
  { id: "bissap", name: "Jus de Bissap Maison", description: "Boisson rafraîchissante à l'hibiscus", price: 500, category: "boissons", image: "https://images.unsplash.com/photo-1546039907-7fa05f864c02?w=800&q=80" },
  { id: "eau", name: "Eau minérale", description: "Bouteille 50cl", price: 300, category: "boissons", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80" },
  { id: "biere", name: "Bières locales", description: "Awooyo, Pils ou Castel", price: 700, category: "boissons", image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&q=80" },
  { id: "soda", name: "Sodas", description: "Coca, Fanta, Sprite", price: 400, category: "boissons", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800&q=80" }
];
const fmtPrice = (n) => `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
const WHATSAPP = "22890758686";
function CartDrawer() {
  const { items, open } = useCart();
  const [name, setName] = useState("");
  const [mode, setMode] = useState("Sur place");
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const send = () => {
    const lines = items.map((i) => `- ${i.qty} x ${i.name} (${fmtPrice(i.price * i.qty)})`).join("\n");
    const msg = `Bonjour R&B Kings,
Je souhaite passer la commande suivante :

${lines}

Total : ${fmtPrice(total)}
Nom : ${name || "—"}
Mode : ${mode}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };
  return /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 z-[60]",
        style: { background: "rgba(13,13,13,0.45)" },
        onClick: () => cartStore.setOpen(false)
      }
    ),
    /* @__PURE__ */ jsxs(
      motion.aside,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { ease: [0.22, 1, 0.36, 1], duration: 0.45 },
        className: "fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col",
        style: { background: "#FFF8ED", borderLeft: "1px solid #D4A017" },
        children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "flex items-center justify-between px-6 py-5",
              style: { background: "#D4A017", color: "#0D0D0D" },
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx(Crown, { className: "h-5 w-5" }),
                  /* @__PURE__ */ jsx("span", { className: "t-num", style: { fontSize: "1.4rem", letterSpacing: "0.15em" }, children: "Votre Commande" })
                ] }),
                /* @__PURE__ */ jsx("button", { onClick: () => cartStore.setOpen(false), "aria-label": "Fermer", children: /* @__PURE__ */ jsx(X, { className: "h-5 w-5" }) })
              ]
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto px-6 py-5", children: items.length === 0 ? /* @__PURE__ */ jsx("p", { className: "t-editorial italic mt-10 text-center", style: { color: "#8A7A5E", fontSize: "1.15rem" }, children: "Votre panier est vide" }) : /* @__PURE__ */ jsx("ul", { className: "space-y-4", children: items.map((it) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3", style: { borderBottom: "1px solid rgba(212,160,23,0.25)", paddingBottom: "0.85rem" }, children: [
            /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsx("div", { className: "t-editorial", style: { fontWeight: 600, fontSize: "1.15rem", color: "#0D0D0D" }, children: it.name }),
              /* @__PURE__ */ jsx("div", { className: "t-num", style: { color: "#D4A017", fontSize: "1.15rem" }, children: fmtPrice(it.price * it.qty) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("button", { onClick: () => cartStore.setQty(it.id, it.qty - 1), className: "rounded border p-1", style: { borderColor: "#D4A017" }, children: /* @__PURE__ */ jsx(Minus, { className: "h-3.5 w-3.5" }) }),
              /* @__PURE__ */ jsx("span", { style: { fontFamily: "Space Grotesk", fontWeight: 600, minWidth: 18, textAlign: "center" }, children: it.qty }),
              /* @__PURE__ */ jsx("button", { onClick: () => cartStore.setQty(it.id, it.qty + 1), className: "rounded border p-1", style: { borderColor: "#D4A017" }, children: /* @__PURE__ */ jsx(Plus, { className: "h-3.5 w-3.5" }) })
            ] })
          ] }, it.id)) }) }),
          items.length > 0 && /* @__PURE__ */ jsxs("div", { className: "px-6 pb-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "mb-4 flex items-center justify-between rounded px-4 py-3", style: { background: "#D4A017" }, children: [
              /* @__PURE__ */ jsx("span", { style: { fontFamily: "Space Grotesk", fontWeight: 600, color: "#0D0D0D", letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.8rem" }, children: "Total" }),
              /* @__PURE__ */ jsx("span", { className: "t-num", style: { fontSize: "1.8rem", color: "#0D0D0D" }, children: fmtPrice(total) })
            ] }),
            /* @__PURE__ */ jsx(
              "input",
              {
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "Votre nom",
                className: "input-material mb-3"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "mb-4 flex gap-2", children: ["Sur place", "À emporter"].map((m) => /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setMode(m),
                className: "flex-1 rounded-full py-2 text-xs",
                style: {
                  fontFamily: "Space Grotesk",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  background: mode === m ? "#0D0D0D" : "transparent",
                  color: mode === m ? "#FAF5E4" : "#0D0D0D",
                  border: "1px solid #0D0D0D"
                },
                children: m
              },
              m
            )) }),
            /* @__PURE__ */ jsx("button", { onClick: send, className: "btn-dark w-full justify-center", children: "Commander via WhatsApp" })
          ] })
        ]
      }
    )
  ] }) });
}
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.2 });
  return /* @__PURE__ */ jsx(motion.div, { className: "scroll-progress", style: { scaleX } });
}
function AnimatedCounter({ to, suffix = "", duration = 1500 }) {
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);
  const [ref, setRef] = useState(null);
  useEffect(() => {
    if (!ref) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(ref);
    return () => obs.disconnect();
  }, [ref, started]);
  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, to, duration]);
  return /* @__PURE__ */ jsxs("span", { ref: setRef, className: "t-num", style: { color: "#D4A017", fontSize: "3rem", lineHeight: 1 }, children: [
    val,
    suffix
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center px-4", style: { background: "#FAF5E4" }, children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "h-display", style: { fontSize: "5rem", color: "#D4A017" }, children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "h-serif mt-2", style: { fontSize: "1.4rem" }, children: "Page introuvable" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 t-editorial italic", style: { color: "#8A7A5E" }, children: "Cette page n'existe pas ou a été déplacée." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(Link, { to: "/", className: "btn-gold", children: "Retour à l'accueil" }) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center px-4", style: { background: "#FAF5E4" }, children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "h-serif", style: { fontSize: "1.6rem" }, children: "Cette page n'a pas pu se charger" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 t-editorial italic", style: { color: "#8A7A5E" }, children: "Une erreur est survenue. Réessayez ou retournez à l'accueil." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-3", children: [
      /* @__PURE__ */ jsx("button", { onClick: () => {
        router2.invalidate();
        reset();
      }, className: "btn-gold", children: "Réessayer" }),
      /* @__PURE__ */ jsx("a", { href: "/", className: "btn-outline-gold", children: "Accueil" })
    ] })
  ] }) });
}
const Route$a = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "R&B Kings — Royauté Urban · Restaurant Lomé, Togo" },
      { name: "description", content: "R&B Kings, restaurant à Lomé (Adidoadin, derrière Ramco). Fried Rice Royal, Tilapia Braisée, ambiance chill, service de roi." },
      { name: "theme-color", content: "#D4A017" },
      { property: "og:title", content: "R&B Kings — Royauté Urban" },
      { property: "og:description", content: "Restaurant à Lomé. Chill, saveurs, couronne." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "R&B Kings" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Serif+Display:ital@0;1&family=Space+Grotesk:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Bebas+Neue&display=swap"
      },
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "fr", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function LayoutInner() {
  const location = useLocation();
  const path = location.pathname;
  const standalone = path.startsWith("/table/") || path.startsWith("/reception") || path.startsWith("/admin");
  if (standalone) {
    return /* @__PURE__ */ jsx(Outlet, {});
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(ScrollProgress, {}),
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsx(
      motion.main,
      {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -12 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        children: /* @__PURE__ */ jsx(Outlet, {})
      },
      path
    ) }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(CartDrawer, {})
  ] });
}
function RootComponent() {
  const { queryClient } = Route$a.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(LayoutInner, {}) });
}
const BASE_URL = "";
const Route$9 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", priority: "1.0", changefreq: "weekly" },
          { path: "/menu", priority: "0.9", changefreq: "weekly" },
          { path: "/about", priority: "0.7", changefreq: "monthly" },
          { path: "/gallery", priority: "0.7", changefreq: "monthly" },
          { path: "/contact", priority: "0.7", changefreq: "monthly" },
          { path: "/reserve", priority: "0.8", changefreq: "monthly" }
        ];
        const urls = entries.map(
          (e) => `  <url><loc>${BASE_URL}${e.path}</loc><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      }
    }
  }
});
const $$splitComponentImporter$8 = () => import("./reserve-BPKH85VG.js");
const Route$8 = createFileRoute("/reserve")({
  head: () => ({
    meta: [{
      title: "Réserver — R&B Kings"
    }, {
      name: "description",
      content: "Réservez votre table à R&B Kings. Confirmation immédiate via WhatsApp."
    }, {
      property: "og:title",
      content: "Réserver une table — R&B Kings"
    }, {
      property: "og:url",
      content: "/reserve"
    }],
    links: [{
      rel: "canonical",
      href: "/reserve"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./reception-CYlaN0LC.js");
const Route$7 = createFileRoute("/reception")({
  head: () => ({
    meta: [{
      title: "Réception — R&B Kings"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./menu-B8S8KKHz.js");
const Route$6 = createFileRoute("/menu")({
  head: () => ({
    meta: [{
      title: "Menu — R&B Kings"
    }, {
      name: "description",
      content: "Découvrez le menu royal de R&B Kings : riz, poissons, grillades, volailles et boissons."
    }, {
      property: "og:title",
      content: "Menu Royal — R&B Kings"
    }, {
      property: "og:description",
      content: "Chaque plat, une expérience de roi."
    }, {
      property: "og:url",
      content: "/menu"
    }],
    links: [{
      rel: "canonical",
      href: "/menu"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./gallery-D0GaHvmU.js");
const Route$5 = createFileRoute("/gallery")({
  head: () => ({
    meta: [{
      title: "Galerie — R&B Kings"
    }, {
      name: "description",
      content: "La galerie de R&B Kings : plats signature, ambiance, rénovation 2025."
    }, {
      property: "og:title",
      content: "Galerie Royale — R&B Kings"
    }, {
      property: "og:url",
      content: "/gallery"
    }],
    links: [{
      rel: "canonical",
      href: "/gallery"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./contact-DaOKGOCt.js");
const Route$4 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — R&B Kings"
    }, {
      name: "description",
      content: "Contactez R&B Kings à Lomé : adresse, horaires, WhatsApp, réseaux."
    }, {
      property: "og:title",
      content: "Contact — R&B Kings"
    }, {
      property: "og:url",
      content: "/contact"
    }],
    links: [{
      rel: "canonical",
      href: "/contact"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./admin-CycvDRKR.js");
const Route$3 = createFileRoute("/admin")({
  head: () => ({
    meta: [{
      title: "Admin — R&B Kings"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./about-CKAcFnJa.js");
const Route$2 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "Notre Histoire — R&B Kings"
    }, {
      name: "description",
      content: "L'histoire de R&B Kings, restaurant à Lomé, et la philosophie Royauté Urban."
    }, {
      property: "og:title",
      content: "Notre Histoire — R&B Kings"
    }, {
      property: "og:url",
      content: "/about"
    }],
    links: [{
      rel: "canonical",
      href: "/about"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-J8Cvg4T3.js");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "R&B Kings — Royauté Urban · Restaurant Lomé"
    }, {
      name: "description",
      content: "Fried Rice Royal, Tilapia Braisée et ambiance chill au cœur de Lomé. Adidoadin, derrière Ramco."
    }, {
      property: "og:title",
      content: "R&B Kings — Royauté Urban"
    }, {
      property: "og:description",
      content: "Chill, saveurs, couronne. Restaurant à Lomé, Togo."
    }, {
      property: "og:url",
      content: "/"
    }],
    links: [{
      rel: "canonical",
      href: "/"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./table._tableNumber-Bv6nC5vV.js");
const Route = createFileRoute("/table/$tableNumber")({
  head: () => ({
    meta: [{
      title: "Commander à table — R&B Kings"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SitemapDotxmlRoute = Route$9.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$a
});
const ReserveRoute = Route$8.update({
  id: "/reserve",
  path: "/reserve",
  getParentRoute: () => Route$a
});
const ReceptionRoute = Route$7.update({
  id: "/reception",
  path: "/reception",
  getParentRoute: () => Route$a
});
const MenuRoute = Route$6.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => Route$a
});
const GalleryRoute = Route$5.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => Route$a
});
const ContactRoute = Route$4.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$a
});
const AdminRoute = Route$3.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$a
});
const AboutRoute = Route$2.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$a
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$a
});
const TableTableNumberRoute = Route.update({
  id: "/table/$tableNumber",
  path: "/table/$tableNumber",
  getParentRoute: () => Route$a
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AdminRoute,
  ContactRoute,
  GalleryRoute,
  MenuRoute,
  ReceptionRoute,
  ReserveRoute,
  SitemapDotxmlRoute,
  TableTableNumberRoute
};
const routeTree = Route$a._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  AnimatedCounter as A,
  CATEGORIES as C,
  MENU as M,
  Route as R,
  WHATSAPP as W,
  cartStore as c,
  fmtPrice as f,
  router as r,
  useCart as u
};

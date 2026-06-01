import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Crown, QrCode } from "lucide-react";
import { P as PinGuard } from "./PinGuard-Dbk_cL-n.js";
function AdminPanel() {
  const [tab, setTab] = useState("qr");
  const [tableNum, setTableNum] = useState("1");
  const qrUrl = typeof window !== "undefined" ? `${window.location.origin}/table/${tableNum}` : `/table/${tableNum}`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrUrl)}&color=0D0D0D&bgcolor=FAF5E4`;
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", style: {
    background: "#FAF5E4"
  }, children: [
    /* @__PURE__ */ jsx("header", { className: "flex items-center justify-between px-6 py-4", style: {
      background: "#FFF8ED",
      borderBottom: "2px solid #D4A017"
    }, children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsx(Crown, { className: "h-6 w-6", style: {
        color: "#D4A017"
      } }),
      /* @__PURE__ */ jsx("span", { className: "h-display", style: {
        fontSize: "1.2rem"
      }, children: "Administration" })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-[220px_1fr]", children: [
      /* @__PURE__ */ jsx("aside", { className: "border-r p-5", style: {
        background: "#FFF8ED",
        borderColor: "rgba(212,160,23,0.3)",
        minHeight: "70vh"
      }, children: [{
        id: "qr",
        label: "QR Tables"
      }, {
        id: "history",
        label: "Historique"
      }, {
        id: "settings",
        label: "Paramètres"
      }].map((t) => /* @__PURE__ */ jsx("button", { onClick: () => setTab(t.id), className: "block w-full rounded px-3 py-2 text-left text-sm", style: {
        fontFamily: "Space Grotesk",
        fontWeight: 500,
        color: tab === t.id ? "#0D0D0D" : "#2D2D2D",
        background: tab === t.id ? "rgba(212,160,23,0.15)" : "transparent",
        borderLeft: tab === t.id ? "3px solid #D4A017" : "3px solid transparent",
        marginBottom: 4
      }, children: t.label }, t.id)) }),
      /* @__PURE__ */ jsxs("main", { className: "p-6", children: [
        tab === "qr" && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "h-serif", style: {
            fontSize: "1.8rem"
          }, children: "Générateur de QR Code" }),
          /* @__PURE__ */ jsx("p", { className: "t-italic mt-1", style: {
            color: "#8A7A5E"
          }, children: "Un QR par table, pour la commande directe" }),
          /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap items-center gap-4", children: [
            /* @__PURE__ */ jsx("label", { className: "t-num", style: {
              color: "#D4A017",
              letterSpacing: "0.2em"
            }, children: "N° Table" }),
            /* @__PURE__ */ jsx("input", { value: tableNum, onChange: (e) => setTableNum(e.target.value), className: "input-material", style: {
              maxWidth: 100
            } })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "rounded-xl p-6", style: {
              background: "#FFF8ED",
              border: "1px solid #D4A017"
            }, children: [
              /* @__PURE__ */ jsx("img", { src: qrSrc, alt: `QR table ${tableNum}`, width: 300, height: 300 }),
              /* @__PURE__ */ jsxs("div", { className: "t-num mt-4 text-center", style: {
                color: "#D4A017",
                fontSize: "1.6rem"
              }, children: [
                "Table ",
                tableNum
              ] }),
              /* @__PURE__ */ jsxs("a", { href: qrSrc, download: `rbkings-table-${tableNum}.png`, className: "btn-gold mt-4 w-full justify-center", children: [
                /* @__PURE__ */ jsx(QrCode, { className: "h-4 w-4" }),
                " Télécharger"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "max-w-md", children: [
              /* @__PURE__ */ jsx("h3", { className: "h-serif", style: {
                fontSize: "1.3rem"
              }, children: "URL" }),
              /* @__PURE__ */ jsx("p", { className: "mt-2 break-all", style: {
                fontFamily: "Space Grotesk",
                color: "#2D2D2D"
              }, children: qrUrl })
            ] })
          ] })
        ] }),
        tab === "history" && /* @__PURE__ */ jsx(HistoryView, {}),
        tab === "settings" && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "h-serif", style: {
            fontSize: "1.8rem"
          }, children: "Paramètres" }),
          /* @__PURE__ */ jsxs("ul", { className: "mt-6 space-y-3", style: {
            fontFamily: "Space Grotesk",
            color: "#2D2D2D"
          }, children: [
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: "WhatsApp :" }),
              " +228 90 75 86 86"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Adresse :" }),
              " Adidoadin, derrière Ramco, Lomé"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: "PIN Réception :" }),
              " 2025"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: "PIN Admin :" }),
              " 4242"
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Horaires :" }),
              " 11h00 – 23h00 tous les jours"
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function HistoryView() {
  const orders = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("rbkings_orders") || "[]") : [];
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h2", { className: "h-serif", style: {
      fontSize: "1.8rem"
    }, children: "Historique des commandes" }),
    orders.length === 0 ? /* @__PURE__ */ jsx("p", { className: "t-italic mt-6", style: {
      color: "#8A7A5E"
    }, children: "Aucune commande enregistrée." }) : /* @__PURE__ */ jsxs("table", { className: "mt-6 w-full text-sm", style: {
      fontFamily: "Space Grotesk"
    }, children: [
      /* @__PURE__ */ jsx("thead", { style: {
        borderBottom: "2px solid #D4A017"
      }, children: /* @__PURE__ */ jsxs("tr", { style: {
        textAlign: "left",
        color: "#D4A017",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        fontSize: "0.75rem"
      }, children: [
        /* @__PURE__ */ jsx("th", { className: "py-2", children: "Table" }),
        /* @__PURE__ */ jsx("th", { children: "Client" }),
        /* @__PURE__ */ jsx("th", { children: "Total" }),
        /* @__PURE__ */ jsx("th", { children: "Statut" }),
        /* @__PURE__ */ jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: orders.map((o) => /* @__PURE__ */ jsxs("tr", { style: {
        borderBottom: "1px solid rgba(212,160,23,0.2)"
      }, children: [
        /* @__PURE__ */ jsx("td", { className: "t-num py-2", style: {
          color: "#D4A017",
          fontSize: "1.1rem"
        }, children: o.table }),
        /* @__PURE__ */ jsx("td", { children: o.customer }),
        /* @__PURE__ */ jsxs("td", { className: "t-num", style: {
          color: "#0D0D0D"
        }, children: [
          o.total.toLocaleString("fr-FR"),
          " FCFA"
        ] }),
        /* @__PURE__ */ jsx("td", { children: o.status }),
        /* @__PURE__ */ jsx("td", { style: {
          color: "#8A7A5E"
        }, children: new Date(o.ts).toLocaleString("fr-FR") })
      ] }, o.id)) })
    ] })
  ] });
}
const SplitComponent = () => /* @__PURE__ */ jsx(PinGuard, { pin: "9999", label: "Espace Administration", children: /* @__PURE__ */ jsx(AdminPanel, {}) });
export {
  SplitComponent as component
};

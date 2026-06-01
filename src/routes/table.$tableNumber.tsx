import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Crown, ShoppingBag, Check } from "lucide-react";
import { CATEGORIES, fmtPrice } from "@/lib/menu-data";
import { useMenu } from "@/lib/menu-store";
import { motion } from "framer-motion";

export const Route = createFileRoute("/table/$tableNumber")({
  head: () => ({ meta: [{ title: "Commander à table — R&B Kings" }] }),
  component: TablePage,
});

type LocalOrder = {
  id: string;
  table: string;
  items: { id: string; name: string; price: number; qty: number }[];
  total: number;
  customer: string;
  ts: number;
  status: "pending" | "confirmed" | "served";
};

function TablePage() {
  const { tableNumber } = Route.useParams();
  const menu = useMenu();
  const [cat, setCat] = useState("tout");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);

  const items = cat === "tout" ? menu : menu.filter((m) => m.category === cat);
  const cartItems = menu.filter((m) => cart[m.id]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = cartItems.reduce((s, i) => s + i.price * cart[i.id], 0);

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const sub = (id: string) =>
    setCart((c) => {
      const v = (c[id] || 0) - 1;
      const n = { ...c };
      if (v <= 0) delete n[id];
      else n[id] = v;
      return n;
    });

  const submit = () => {
    if (cartItems.length === 0) return;
    const order: LocalOrder = {
      id: `o-${Date.now()}`,
      table: tableNumber,
      items: cartItems.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: cart[i.id] })),
      total,
      customer: name || "Anonyme",
      ts: Date.now(),
      status: "pending",
    };
    const prev: LocalOrder[] = JSON.parse(localStorage.getItem("rbkings_orders") || "[]");
    localStorage.setItem("rbkings_orders", JSON.stringify([order, ...prev]));
    setSent(true);
    setCart({});
  };

  if (sent) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center" style={{ background: "#FAF5E4" }}>
        <div>
          <Crown className="mx-auto mb-5 h-14 w-14" style={{ color: "#D4A017" }} strokeWidth={1.4} />
          <h1 className="h-serif" style={{ fontSize: "2.4rem" }}>Commande envoyée !</h1>
          <p className="t-italic mt-3" style={{ color: "#2D2D2D", fontSize: "1.2rem" }}>
            Votre commande pour la Table {tableNumber} a été transmise à la réception.
          </p>
          <button onClick={() => setSent(false)} className="btn-outline-gold mt-8">Nouvelle commande</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#FAF5E4", paddingBottom: 120 }}>
      <header className="px-5 pt-8 pb-5 text-center">
        <div className="flex items-center justify-center gap-2">
          <Crown className="h-5 w-5" style={{ color: "#D4A017" }} />
          <span className="h-display" style={{ fontSize: "1.1rem" }}>R&amp;B Kings</span>
        </div>
        <div className="mx-auto mt-3" style={{ width: 60, height: 2, background: "#D4A017" }} />
        <div className="t-num mt-5" style={{ color: "#D4A017", fontSize: "3.6rem", letterSpacing: "0.15em" }}>
          Table {tableNumber}
        </div>
      </header>

      <div className="px-4">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className="whitespace-nowrap rounded-full px-4 py-1.5 text-sm"
              style={{
                background: cat === c.id ? "#D4A017" : "transparent",
                color: cat === c.id ? "#0D0D0D" : "#2D2D2D",
                border: "1px solid #D4A017",
                fontFamily: cat === c.id ? "Bebas Neue" : "Space Grotesk",
                fontWeight: 500,
                letterSpacing: cat === c.id ? "0.15em" : "0.04em",
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mx-auto grid max-w-3xl gap-3">
          {items.map((it) => (
            <motion.div
              key={it.id}
              layout
              className="flex items-center gap-4 rounded-xl p-3"
              style={{ background: "#FFF8ED", border: "1px solid rgba(212,160,23,0.3)" }}
            >
              <img src={it.image} alt={it.name} className="h-20 w-20 rounded-lg object-cover" loading="lazy" />
              <div className="flex-1">
                <div className="t-editorial" style={{ fontSize: "1.15rem", fontWeight: 600, color: "#0D0D0D" }}>{it.name}</div>
                <div className="t-num" style={{ color: "#D4A017", fontSize: "1.2rem" }}>{fmtPrice(it.price)}</div>
              </div>
              {cart[it.id] ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => sub(it.id)} className="h-8 w-8 rounded-full border" style={{ borderColor: "#D4A017" }}>−</button>
                  <span className="t-num" style={{ minWidth: 24, textAlign: "center", color: "#0D0D0D", fontSize: "1.2rem" }}>{cart[it.id]}</span>
                  <button onClick={() => add(it.id)} className="h-8 w-8 rounded-full" style={{ background: "#D4A017", color: "#0D0D0D" }}>+</button>
                </div>
              ) : (
                <button onClick={() => add(it.id)} className="btn-outline-gold" style={{ padding: "0.5rem 1rem" }}>+</button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {count > 0 && (
        <div
          className="fixed bottom-0 left-0 right-0 z-40 px-5 py-4"
          style={{ background: "#FAF5E4", borderTop: "2px solid #D4A017", boxShadow: "0 -10px 30px -10px rgba(184,134,11,0.4)" }}
        >
          <div className="mx-auto flex max-w-3xl items-center gap-4">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre nom" className="input-material flex-1" />
            <div className="text-right">
              <div className="text-xs" style={{ color: "#8A7A5E", fontFamily: "Space Grotesk" }}>{count} articles</div>
              <div className="t-num" style={{ color: "#D4A017", fontSize: "1.5rem" }}>{fmtPrice(total)}</div>
            </div>
            <button onClick={submit} className="btn-dark">
              <ShoppingBag className="h-4 w-4" /> Envoyer
            </button>
          </div>
        </div>
      )}

      {count === 0 && (
        <div className="fixed bottom-6 right-6">
          <div className="rounded-full p-3" style={{ background: "#0D0D0D", color: "#D4A017" }}>
            <Check className="h-5 w-5" />
          </div>
        </div>
      )}
    </div>
  );
}

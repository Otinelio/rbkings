import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Crown } from "lucide-react";
import { PinGuard } from "@/components/PinGuard";
import { fmtPrice } from "@/lib/menu-data";

export const Route = createFileRoute("/reception")({
  head: () => ({ meta: [{ title: "Réception — R&B Kings" }] }),
  component: () => (
    <PinGuard pin="9999" label="Espace Réception">
      <ReceptionDash />
    </PinGuard>
  ),
});

type Order = {
  id: string;
  table: string;
  items: { id: string; name: string; price: number; qty: number }[];
  total: number;
  customer: string;
  ts: number;
  status: "pending" | "confirmed" | "served";
};

const STATUS_META = {
  pending: { dot: "#D4A017", label: "En attente" },
  confirmed: { dot: "#3B82F6", label: "Confirmé" },
  served: { dot: "#10B981", label: "Servi" },
};

function playChime() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.setValueAtTime(880, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.2);
    g.gain.setValueAtTime(0.18, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    o.start(); o.stop(ctx.currentTime + 0.5);
  } catch { /* ignore */ }
}

function ReceptionDash() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [lastIds, setLastIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const load = () => {
      const o: Order[] = JSON.parse(localStorage.getItem("rbkings_orders") || "[]");
      setOrders((curr) => {
        const newOnes = o.filter((x) => !lastIds.has(x.id));
        if (newOnes.length > 0 && curr.length > 0) playChime();
        return o;
      });
      setLastIds(new Set(o.map((x) => x.id)));
    };
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [lastIds]);

  const update = (id: string, status: Order["status"]) => {
    const next = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(next);
    localStorage.setItem("rbkings_orders", JSON.stringify(next));
  };

  const clearAll = () => {
    if (!confirm("Effacer toutes les commandes ?")) return;
    localStorage.setItem("rbkings_orders", "[]");
    setOrders([]);
  };

  const pending = orders.filter((o) => o.status === "pending").length;
  const totalSales = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="min-h-screen" style={{ background: "#FAF5E4" }}>
      <header
        className="flex items-center justify-between px-6 py-4"
        style={{ background: "#FFF8ED", borderBottom: "2px solid #D4A017" }}
      >
        <div className="flex items-center gap-3">
          <Crown className="h-6 w-6" style={{ color: "#D4A017" }} />
          <span className="h-display" style={{ fontSize: "1.2rem" }}>Réception</span>
        </div>
        <button onClick={clearAll} className="btn-outline-gold" style={{ padding: "0.4rem 0.9rem", fontSize: "0.7rem" }}>Réinitialiser</button>
      </header>

      <div className="grid grid-cols-3 gap-4 px-6 py-5">
        {[
          { label: "Commandes", value: orders.length },
          { label: "En attente", value: pending },
          { label: "Total ventes", value: fmtPrice(totalSales) },
        ].map((s) => (
          <div key={s.label} className="card-royal p-5 text-center">
            <div className="t-num" style={{ color: "#D4A017", fontSize: "2rem" }}>{s.value}</div>
            <div className="text-xs uppercase" style={{ letterSpacing: "0.2em", color: "#8A7A5E", fontFamily: "Space Grotesk" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="px-6 pb-10">
        {orders.length === 0 ? (
          <p className="t-italic py-20 text-center" style={{ color: "#8A7A5E", fontSize: "1.2rem" }}>Aucune commande pour le moment</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {orders.map((o) => {
              const meta = STATUS_META[o.status];
              return (
                <div key={o.id} className="card-royal p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="t-num" style={{ color: "#D4A017", fontSize: "2rem" }}>TABLE {o.table}</div>
                    <div className="flex items-center gap-2 text-xs" style={{ fontFamily: "Space Grotesk" }}>
                      <span style={{ width: 9, height: 9, background: meta.dot, borderRadius: 99, display: "inline-block" }} />
                      {meta.label}
                    </div>
                  </div>
                  <div style={{ fontFamily: "Space Grotesk", fontWeight: 600, color: "#0D0D0D" }}>{o.customer}</div>
                  <ul className="t-editorial mt-2 space-y-0.5" style={{ color: "#2D2D2D" }}>
                    {o.items.map((i) => (
                      <li key={i.id}>{i.qty} × {i.name}</li>
                    ))}
                  </ul>
                  <div className="t-num mt-3" style={{ color: "#D4A017", fontSize: "1.5rem" }}>{fmtPrice(o.total)}</div>
                  <div className="mt-1 text-xs" style={{ fontFamily: "Space Grotesk", fontWeight: 300, color: "#8A7A5E" }}>
                    {new Date(o.ts).toLocaleString("fr-FR")}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {o.status !== "confirmed" && o.status !== "served" && (
                      <button onClick={() => update(o.id, "confirmed")} className="rounded border px-3 py-1.5 text-xs" style={{ borderColor: "#3B82F6", color: "#3B82F6", fontFamily: "Space Grotesk", fontWeight: 600 }}>Confirmer</button>
                    )}
                    {o.status !== "served" && (
                      <button onClick={() => update(o.id, "served")} className="rounded border px-3 py-1.5 text-xs" style={{ borderColor: "#10B981", color: "#10B981", fontFamily: "Space Grotesk", fontWeight: 600 }}>Servi</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

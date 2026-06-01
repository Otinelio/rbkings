import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Crown, QrCode } from "lucide-react";
import { PinGuard } from "@/components/PinGuard";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — R&B Kings" }] }),
  component: () => (
    <PinGuard pin="9999" label="Espace Administration">
      <AdminPanel />
    </PinGuard>
  ),
});

function AdminPanel() {
  const [tab, setTab] = useState<"qr" | "settings" | "history">("qr");
  const [tableNum, setTableNum] = useState("1");
  const qrUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/table/${tableNum}`
      : `/table/${tableNum}`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrUrl)}&color=0D0D0D&bgcolor=FAF5E4`;

  return (
    <div className="min-h-screen" style={{ background: "#FAF5E4" }}>
      <header
        className="flex items-center justify-between px-6 py-4"
        style={{ background: "#FFF8ED", borderBottom: "2px solid #D4A017" }}
      >
        <div className="flex items-center gap-3">
          <Crown className="h-6 w-6" style={{ color: "#D4A017" }} />
          <span className="h-display" style={{ fontSize: "1.2rem" }}>Administration</span>
        </div>
      </header>

      <div className="grid md:grid-cols-[220px_1fr]">
        <aside className="border-r p-5" style={{ background: "#FFF8ED", borderColor: "rgba(212,160,23,0.3)", minHeight: "70vh" }}>
          {[
            { id: "qr", label: "QR Tables" },
            { id: "history", label: "Historique" },
            { id: "settings", label: "Paramètres" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className="block w-full rounded px-3 py-2 text-left text-sm"
              style={{
                fontFamily: "Space Grotesk",
                fontWeight: 500,
                color: tab === t.id ? "#0D0D0D" : "#2D2D2D",
                background: tab === t.id ? "rgba(212,160,23,0.15)" : "transparent",
                borderLeft: tab === t.id ? "3px solid #D4A017" : "3px solid transparent",
                marginBottom: 4,
              }}
            >
              {t.label}
            </button>
          ))}
        </aside>

        <main className="p-6">
          {tab === "qr" && (
            <div>
              <h2 className="h-serif" style={{ fontSize: "1.8rem" }}>Générateur de QR Code</h2>
              <p className="t-italic mt-1" style={{ color: "#8A7A5E" }}>Un QR par table, pour la commande directe</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <label className="t-num" style={{ color: "#D4A017", letterSpacing: "0.2em" }}>N° Table</label>
                <input value={tableNum} onChange={(e) => setTableNum(e.target.value)} className="input-material" style={{ maxWidth: 100 }} />
              </div>
              <div className="mt-8 flex flex-wrap gap-8">
                <div className="rounded-xl p-6" style={{ background: "#FFF8ED", border: "1px solid #D4A017" }}>
                  <img src={qrSrc} alt={`QR table ${tableNum}`} width={300} height={300} />
                  <div className="t-num mt-4 text-center" style={{ color: "#D4A017", fontSize: "1.6rem" }}>Table {tableNum}</div>
                  <a href={qrSrc} download={`rbkings-table-${tableNum}.png`} className="btn-gold mt-4 w-full justify-center">
                    <QrCode className="h-4 w-4" /> Télécharger
                  </a>
                </div>
                <div className="max-w-md">
                  <h3 className="h-serif" style={{ fontSize: "1.3rem" }}>URL</h3>
                  <p className="mt-2 break-all" style={{ fontFamily: "Space Grotesk", color: "#2D2D2D" }}>{qrUrl}</p>
                </div>
              </div>
            </div>
          )}

          {tab === "history" && <HistoryView />}

          {tab === "settings" && (
            <div>
              <h2 className="h-serif" style={{ fontSize: "1.8rem" }}>Paramètres</h2>
              <ul className="mt-6 space-y-3" style={{ fontFamily: "Space Grotesk", color: "#2D2D2D" }}>
                <li><strong>WhatsApp :</strong> +228 90 75 86 86</li>
                <li><strong>Adresse :</strong> Adidoadin, derrière Ramco, Lomé</li>
                <li><strong>PIN Réception :</strong> 2025</li>
                <li><strong>PIN Admin :</strong> 4242</li>
                <li><strong>Horaires :</strong> 11h00 – 23h00 tous les jours</li>
              </ul>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function HistoryView() {
  const orders: Array<{ id: string; table: string; total: number; customer: string; ts: number; status: string }> =
    typeof window !== "undefined" ? JSON.parse(localStorage.getItem("rbkings_orders") || "[]") : [];
  return (
    <div>
      <h2 className="h-serif" style={{ fontSize: "1.8rem" }}>Historique des commandes</h2>
      {orders.length === 0 ? (
        <p className="t-italic mt-6" style={{ color: "#8A7A5E" }}>Aucune commande enregistrée.</p>
      ) : (
        <table className="mt-6 w-full text-sm" style={{ fontFamily: "Space Grotesk" }}>
          <thead style={{ borderBottom: "2px solid #D4A017" }}>
            <tr style={{ textAlign: "left", color: "#D4A017", letterSpacing: "0.15em", textTransform: "uppercase", fontSize: "0.75rem" }}>
              <th className="py-2">Table</th><th>Client</th><th>Total</th><th>Statut</th><th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} style={{ borderBottom: "1px solid rgba(212,160,23,0.2)" }}>
                <td className="t-num py-2" style={{ color: "#D4A017", fontSize: "1.1rem" }}>{o.table}</td>
                <td>{o.customer}</td>
                <td className="t-num" style={{ color: "#0D0D0D" }}>{o.total.toLocaleString("fr-FR")} FCFA</td>
                <td>{o.status}</td>
                <td style={{ color: "#8A7A5E" }}>{new Date(o.ts).toLocaleString("fr-FR")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Crown } from "lucide-react";
import { PinGuard } from "@/components/PinGuard";
import { MenuManager } from "@/components/admin/MenuManager";
import { SignaturesManager } from "@/components/admin/SignaturesManager";
import { TablesQrManager } from "@/components/admin/TablesQrManager";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — R&B Kings" }] }),
  component: () => (
    <PinGuard pin="9999" label="Espace Administration">
      <AdminPanel />
    </PinGuard>
  ),
});

type AdminTab = "qr" | "menu" | "signatures" | "history" | "settings";

const TABS: { id: AdminTab; label: string }[] = [
  { id: "qr", label: "QR Tables" },
  { id: "menu", label: "Carte / Menu" },
  { id: "signatures", label: "Spécialités" },
  { id: "history", label: "Historique" },
  { id: "settings", label: "Paramètres" },
];

function AdminPanel() {
  const [tab, setTab] = useState<AdminTab>("qr");

  return (
    <div className="min-h-screen" style={{ background: "#FAF5E4" }}>
      <header
        className="flex items-center justify-between px-6 py-4"
        style={{ background: "#FFF8ED", borderBottom: "2px solid #D4A017" }}
      >
        <div className="flex items-center gap-3">
          <Crown className="h-6 w-6" style={{ color: "#D4A017" }} />
          <span className="h-display" style={{ fontSize: "1.2rem" }}>
            Administration
          </span>
        </div>
      </header>

      <div className="grid md:grid-cols-[220px_1fr]">
        <aside
          className="border-r p-5"
          style={{ background: "#FFF8ED", borderColor: "rgba(212,160,23,0.3)", minHeight: "70vh" }}
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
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
          {tab === "qr" && <TablesQrManager />}
          {tab === "menu" && <MenuManager />}
          {tab === "signatures" && <SignaturesManager />}
          {tab === "history" && <HistoryView />}
          {tab === "settings" && <SettingsView />}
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
      <h2 className="h-serif" style={{ fontSize: "1.8rem" }}>
        Historique des commandes
      </h2>
      {orders.length === 0 ? (
        <p className="t-italic mt-6" style={{ color: "#8A7A5E" }}>
          Aucune commande enregistrée.
        </p>
      ) : (
        <table className="mt-6 w-full text-sm" style={{ fontFamily: "Space Grotesk" }}>
          <thead style={{ borderBottom: "2px solid #D4A017" }}>
            <tr
              style={{
                textAlign: "left",
                color: "#D4A017",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontSize: "0.75rem",
              }}
            >
              <th className="py-2">Table</th>
              <th>Client</th>
              <th>Total</th>
              <th>Statut</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} style={{ borderBottom: "1px solid rgba(212,160,23,0.2)" }}>
                <td className="t-num py-2" style={{ color: "#D4A017", fontSize: "1.1rem" }}>
                  {o.table}
                </td>
                <td>{o.customer}</td>
                <td className="t-num" style={{ color: "#0D0D0D" }}>
                  {o.total.toLocaleString("fr-FR")} FCFA
                </td>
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

function SettingsView() {
  return (
    <div>
      <h2 className="h-serif" style={{ fontSize: "1.8rem" }}>
        Paramètres
      </h2>
      <ul className="mt-6 space-y-3" style={{ fontFamily: "Space Grotesk", color: "#2D2D2D" }}>
        <li>
          <strong>WhatsApp :</strong> +228 90 75 86 86
        </li>
        <li>
          <strong>Adresse :</strong> Adidoadin, derrière Ramco, Lomé
        </li>
        <li>
          <strong>PIN Admin / Réception :</strong> 9999
        </li>
        <li>
          <strong>Horaires :</strong> 11h00 – 23h00 tous les jours
        </li>
        <li className="text-sm" style={{ color: "#8A7A5E" }}>
          Menu, spécialités et tables sont enregistrés dans le navigateur (localStorage) de cet appareil.
        </li>
      </ul>
    </div>
  );
}

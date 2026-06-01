import { useState } from "react";
import { Plus, QrCode, Trash2 } from "lucide-react";
import { parseTableInput, tableQrSrc, tableQrUrl, tablesStore, useTables } from "@/lib/tables-store";

export function TablesQrManager() {
  const tables = useTables();
  const [single, setSingle] = useState("");
  const [bulk, setBulk] = useState("");

  const addSingle = () => {
    if (!single.trim()) return;
    if (!tablesStore.add(single.trim())) {
      alert("Cette table existe déjà.");
      return;
    }
    setSingle("");
  };

  const addBulk = () => {
    const nums = parseTableInput(bulk);
    if (nums.length === 0) {
      alert("Indiquez des numéros (ex. 9,10 ou 9-15).");
      return;
    }
    tablesStore.addMany(nums);
    setBulk("");
  };

  return (
    <div>
      <h2 className="h-serif" style={{ fontSize: "1.8rem" }}>
        QR Codes — Tables
      </h2>
      <p className="t-italic mt-1" style={{ color: "#8A7A5E" }}>
        Gérez plusieurs tables et téléchargez un QR par table
      </p>

      <div className="mt-6 flex flex-wrap gap-6">
        <div className="rounded-xl p-5" style={{ background: "#FFF8ED", border: "1px solid rgba(212,160,23,0.4)", minWidth: 220 }}>
          <label className="t-num text-xs" style={{ color: "#D4A017", letterSpacing: "0.15em" }}>
            Ajouter une table
          </label>
          <div className="mt-2 flex gap-2">
            <input
              value={single}
              onChange={(e) => setSingle(e.target.value)}
              placeholder="ex. 12"
              className="input-material flex-1"
              onKeyDown={(e) => e.key === "Enter" && addSingle()}
            />
            <button type="button" onClick={addSingle} className="btn-gold inline-flex items-center gap-1 px-3">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          className="flex-1 rounded-xl p-5"
          style={{ background: "#FFF8ED", border: "1px solid rgba(212,160,23,0.4)", minWidth: 280 }}
        >
          <label className="t-num text-xs" style={{ color: "#D4A017", letterSpacing: "0.15em" }}>
            Ajouter plusieurs (9,10 ou 9-15)
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            <input
              value={bulk}
              onChange={(e) => setBulk(e.target.value)}
              placeholder="1,2,3 ou 9-20"
              className="input-material min-w-[200px] flex-1"
              onKeyDown={(e) => e.key === "Enter" && addBulk()}
            />
            <button type="button" onClick={addBulk} className="btn-outline-gold">
              Ajouter la série
            </button>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm" style={{ fontFamily: "Space Grotesk", color: "#8A7A5E" }}>
        {tables.length} table{tables.length > 1 ? "s" : ""} enregistrée{tables.length > 1 ? "s" : ""}
      </p>

      {tables.length === 0 ? (
        <p className="t-italic mt-6" style={{ color: "#8A7A5E" }}>
          Aucune table. Ajoutez au moins un numéro pour générer des QR.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tables.map((num) => {
            const url = tableQrUrl(num);
            const src = tableQrSrc(num);
            return (
              <div
                key={num}
                className="rounded-xl p-4"
                style={{ background: "#FFF8ED", border: "1px solid #D4A017" }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="t-num" style={{ color: "#D4A017", fontSize: "1.4rem" }}>
                    Table {num}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Supprimer la table ${num} ?`)) tablesStore.remove(num);
                    }}
                    className="rounded p-1"
                    style={{ color: "#B4451F" }}
                    aria-label={`Supprimer table ${num}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <img src={src} alt={`QR table ${num}`} width={220} height={220} className="mx-auto mt-3" />
                <p className="mt-2 break-all text-xs" style={{ color: "#8A7A5E" }}>
                  {url}
                </p>
                <a
                  href={src}
                  download={`rbkings-table-${num}.png`}
                  className="btn-gold mt-3 flex w-full items-center justify-center gap-2 text-sm"
                >
                  <QrCode className="h-4 w-4" /> Télécharger
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

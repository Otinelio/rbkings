import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { fmtPrice, type MenuItem } from "@/lib/menu-data";
import { menuStore, newMenuId, useSignatures } from "@/lib/menu-store";
import {
  MenuItemForm,
  emptyMenuForm,
  formToMenuItem,
  menuItemToForm,
  type MenuFormValues,
} from "./MenuItemForm";

export function SignaturesManager() {
  const signatures = useSignatures();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<MenuFormValues | null>(null);

  const startCreate = () => {
    setEditingId(null);
    setForm(emptyMenuForm({ badge: "SIGNATURE" }));
  };

  const startEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setForm(menuItemToForm({ ...item, badge: "SIGNATURE" }));
  };

  const cancel = () => {
    setEditingId(null);
    setForm(null);
  };

  const save = () => {
    if (!form) return;
    const id = editingId ?? newMenuId();
    const item = formToMenuItem({ ...form, badge: "SIGNATURE" }, id);
    if (!item) return;
    if (editingId) menuStore.update(editingId, { ...item, badge: "SIGNATURE" });
    else menuStore.add({ ...item, badge: "SIGNATURE" });
    cancel();
  };

  const removeSignature = (item: MenuItem) => {
    if (confirm(`Retirer « ${item.name} » des Spécialités Maison ? (le plat reste au menu)`)) {
      menuStore.update(item.id, { badge: undefined });
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="h-serif" style={{ fontSize: "1.8rem" }}>
            Spécialités Maison
          </h2>
          <p className="t-italic mt-1" style={{ color: "#8A7A5E" }}>
            Plats affichés sur l&apos;accueil (section « Les Plats du Roi »), badge SIGNATURE
          </p>
        </div>
        {!form && (
          <button type="button" onClick={startCreate} className="btn-gold inline-flex items-center gap-2">
            <Plus className="h-4 w-4" /> Nouvelle spécialité
          </button>
        )}
      </div>

      {form && (
        <div className="mt-6 rounded-xl p-6" style={{ background: "#FFF8ED", border: "1px solid #D4A017" }}>
          <h3 className="h-serif mb-4" style={{ fontSize: "1.2rem" }}>
            {editingId ? "Modifier la spécialité" : "Nouvelle spécialité"}
          </h3>
          <MenuItemForm values={form} onChange={setForm} lockSignature />
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={save} className="btn-gold">
              Enregistrer
            </button>
            <button type="button" onClick={cancel} className="btn-outline-gold">
              Annuler
            </button>
          </div>
        </div>
      )}

      {signatures.length === 0 ? (
        <p className="t-italic mt-8" style={{ color: "#8A7A5E" }}>
          Aucune spécialité. Ajoutez-en pour les afficher sur la page d&apos;accueil.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {signatures.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-xl"
              style={{ background: "#FFF8ED", border: "1px solid rgba(212,160,23,0.5)" }}
            >
              <div style={{ height: 140 }}>
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="t-editorial font-semibold" style={{ fontSize: "1.2rem" }}>
                  {item.name}
                </h3>
                <p className="mt-1 text-sm" style={{ color: "#8A7A5E" }}>
                  {item.description}
                </p>
                <p className="t-num mt-2" style={{ color: "#D4A017", fontSize: "1.3rem" }}>
                  {fmtPrice(item.price)}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="btn-outline-gold inline-flex flex-1 items-center justify-center gap-1 text-xs"
                  >
                    <Pencil className="h-3 w-3" /> Modifier
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSignature(item)}
                    className="inline-flex items-center justify-center gap-1 rounded px-3 py-2 text-xs"
                    style={{ border: "1px solid #B4451F", color: "#B4451F" }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { fmtPrice, type MenuItem } from "@/lib/menu-data";
import { menuStore, newMenuId, useMenu } from "@/lib/menu-store";
import {
  MenuItemForm,
  emptyMenuForm,
  formToMenuItem,
  menuItemToForm,
  type MenuFormValues,
} from "./MenuItemForm";

export function MenuManager() {
  const menu = useMenu();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<MenuFormValues | null>(null);

  const startCreate = () => {
    setEditingId(null);
    setForm(emptyMenuForm());
  };

  const startEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setForm(menuItemToForm(item));
  };

  const cancel = () => {
    setEditingId(null);
    setForm(null);
  };

  const save = () => {
    if (!form) return;
    const id = editingId ?? newMenuId();
    const item = formToMenuItem(form, id);
    if (!item) return;
    if (editingId) menuStore.update(editingId, item);
    else menuStore.add(item);
    cancel();
  };

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="h-serif" style={{ fontSize: "1.8rem" }}>
            Carte & Menu
          </h2>
          <p className="t-italic mt-1" style={{ color: "#8A7A5E" }}>
            Ajouter, modifier ou supprimer les plats affichés sur le site et aux tables
          </p>
        </div>
        {!form && (
          <button type="button" onClick={startCreate} className="btn-gold inline-flex items-center gap-2">
            <Plus className="h-4 w-4" /> Nouveau plat
          </button>
        )}
      </div>

      {form && (
        <div className="mt-6 rounded-xl p-6" style={{ background: "#FFF8ED", border: "1px solid #D4A017" }}>
          <h3 className="h-serif mb-4" style={{ fontSize: "1.2rem" }}>
            {editingId ? "Modifier le plat" : "Nouveau plat"}
          </h3>
          <MenuItemForm values={form} onChange={setForm} />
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

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm" style={{ fontFamily: "Space Grotesk" }}>
          <thead style={{ borderBottom: "2px solid #D4A017" }}>
            <tr
              style={{
                textAlign: "left",
                color: "#D4A017",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontSize: "0.7rem",
              }}
            >
              <th className="py-2 pr-2">Plat</th>
              <th className="py-2 pr-2">Catégorie</th>
              <th className="py-2 pr-2">Prix</th>
              <th className="py-2 pr-2">Badge</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {menu.map((item) => (
              <tr key={item.id} style={{ borderBottom: "1px solid rgba(212,160,23,0.2)" }}>
                <td className="py-3 pr-2">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-xs" style={{ color: "#8A7A5E" }}>
                    {item.description.slice(0, 60)}
                    {item.description.length > 60 ? "…" : ""}
                  </div>
                </td>
                <td className="py-3 pr-2 capitalize">{item.category}</td>
                <td className="t-num py-3 pr-2" style={{ color: "#D4A017" }}>
                  {fmtPrice(item.price)}
                </td>
                <td className="py-3 pr-2">{item.badge ?? "—"}</td>
                <td className="py-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="btn-outline-gold inline-flex items-center gap-1 px-2 py-1 text-xs"
                      aria-label={`Modifier ${item.name}`}
                    >
                      <Pencil className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Supprimer « ${item.name} » ?`)) menuStore.remove(item.id);
                      }}
                      className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs"
                      style={{ border: "1px solid #B4451F", color: "#B4451F" }}
                      aria-label={`Supprimer ${item.name}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

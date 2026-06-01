import type { MenuItem } from "@/lib/menu-data";

const CATEGORIES: MenuItem["category"][] = ["riz", "poissons", "volailles", "boissons", "desserts"];

export type MenuFormValues = {
  name: string;
  description: string;
  price: string;
  category: MenuItem["category"];
  badge: "" | "SIGNATURE" | "POPULAIRE";
  image: string;
};

export const emptyMenuForm = (defaults?: Partial<MenuFormValues>): MenuFormValues => ({
  name: "",
  description: "",
  price: "",
  category: "riz",
  badge: "",
  image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
  ...defaults,
});

export function menuItemToForm(item: MenuItem): MenuFormValues {
  return {
    name: item.name,
    description: item.description,
    price: String(item.price),
    category: item.category,
    badge: item.badge ?? "",
    image: item.image,
  };
}

export function formToMenuItem(values: MenuFormValues, id: string): MenuItem | null {
  const price = Number(values.price);
  if (!values.name.trim() || !values.description.trim() || Number.isNaN(price) || price < 0) {
    return null;
  }
  return {
    id,
    name: values.name.trim(),
    description: values.description.trim(),
    price,
    category: values.category,
    badge: values.badge || undefined,
    image: values.image.trim() || "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
  };
}

type Props = {
  values: MenuFormValues;
  onChange: (v: MenuFormValues) => void;
  lockSignature?: boolean;
};

export function MenuItemForm({ values, onChange, lockSignature }: Props) {
  const set = (patch: Partial<MenuFormValues>) => onChange({ ...values, ...patch });

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="sm:col-span-2">
        <span className="t-num text-xs" style={{ color: "#D4A017", letterSpacing: "0.15em" }}>Nom</span>
        <input className="input-material mt-1 w-full" value={values.name} onChange={(e) => set({ name: e.target.value })} />
      </label>
      <label className="sm:col-span-2">
        <span className="t-num text-xs" style={{ color: "#D4A017", letterSpacing: "0.15em" }}>Description</span>
        <textarea
          className="input-material mt-1 w-full resize-y"
          rows={2}
          value={values.description}
          onChange={(e) => set({ description: e.target.value })}
        />
      </label>
      <label>
        <span className="t-num text-xs" style={{ color: "#D4A017", letterSpacing: "0.15em" }}>Prix (FCFA)</span>
        <input
          type="number"
          min={0}
          className="input-material mt-1 w-full"
          value={values.price}
          onChange={(e) => set({ price: e.target.value })}
        />
      </label>
      <label>
        <span className="t-num text-xs" style={{ color: "#D4A017", letterSpacing: "0.15em" }}>Catégorie</span>
        <select
          className="input-material mt-1 w-full"
          value={values.category}
          onChange={(e) => set({ category: e.target.value as MenuItem["category"] })}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
      {!lockSignature && (
        <label>
          <span className="t-num text-xs" style={{ color: "#D4A017", letterSpacing: "0.15em" }}>Badge</span>
          <select
            className="input-material mt-1 w-full"
            value={values.badge}
            onChange={(e) => set({ badge: e.target.value as MenuFormValues["badge"] })}
          >
            <option value="">Aucun</option>
            <option value="SIGNATURE">SIGNATURE</option>
            <option value="POPULAIRE">POPULAIRE</option>
          </select>
        </label>
      )}
      <label className={lockSignature ? "sm:col-span-2" : ""}>
        <span className="t-num text-xs" style={{ color: "#D4A017", letterSpacing: "0.15em" }}>Image (URL)</span>
        <input className="input-material mt-1 w-full" value={values.image} onChange={(e) => set({ image: e.target.value })} />
      </label>
    </div>
  );
}

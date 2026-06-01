import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { GoldDivider } from "@/components/Ornaments";
import { MenuGrid } from "@/components/MenuGrid";
import { cartStore, useCart } from "@/lib/cart-store";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — R&B Kings" },
      { name: "description", content: "Découvrez le menu royal de R&B Kings : riz, poissons, grillades, volailles et boissons." },
      { property: "og:title", content: "Menu Royal — R&B Kings" },
      { property: "og:description", content: "Chaque plat, une expérience de roi." },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="px-5 pt-14 pb-24" style={{ background: "#FAF5E4", minHeight: "70vh" }}>
      <div className="mx-auto max-w-6xl">
        <header className="mb-14 text-center">
          <h1 className="h-serif" style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)" }}>Notre Menu Royal</h1>
          <p className="t-italic mt-2" style={{ color: "#D4A017", fontSize: "1.2rem" }}>
            Chaque plat, une expérience de roi
          </p>
          <div className="mt-5 flex justify-center"><GoldDivider /></div>
        </header>
        <MenuGrid />
      </div>

      {count > 0 && (
        <button
          onClick={() => cartStore.setOpen(true)}
          className="btn-dark fixed bottom-6 right-6 z-40 shadow-lg"
          style={{ borderRadius: 999, padding: "1rem 1.5rem" }}
        >
          <ShoppingBag className="h-4 w-4" /> Panier ({count})
        </button>
      )}
    </div>
  );
}

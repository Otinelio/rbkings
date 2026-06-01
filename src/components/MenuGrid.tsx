import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CATEGORIES } from "@/lib/menu-data";
import { useMenu } from "@/lib/menu-store";
import { MenuCard } from "./MenuCard";

export function MenuGrid() {
  const menu = useMenu();
  const [cat, setCat] = useState<string>("tout");
  const items = cat === "tout" ? menu : menu.filter((i) => i.category === cat);

  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {CATEGORIES.map((c) => {
          const active = cat === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className="relative rounded-full px-5 py-2"
              style={{
                fontFamily: active ? "Bebas Neue" : "Space Grotesk",
                fontWeight: 500,
                letterSpacing: active ? "0.18em" : "0.05em",
                fontSize: active ? "1rem" : "0.85rem",
                background: active ? "#D4A017" : "transparent",
                color: active ? "#0D0D0D" : "#2D2D2D",
                border: "1px solid #D4A017",
                transition: "all 0.25s ease",
              }}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((it, i) => (
            <MenuCard key={it.id} item={it} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

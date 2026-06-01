import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cartStore } from "@/lib/cart-store";
import { type MenuItem, fmtPrice } from "@/lib/menu-data";

export function MenuCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (index % 6) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="card-royal flex flex-col overflow-hidden"
    >
      <div className="zoom-img-wrap" style={{ height: 200 }}>
        <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
        {item.badge && (
          <span className="badge-gold absolute left-3 top-3" style={{ position: "absolute" }}>
            {item.badge}
          </span>
        )}
        <div className="zoom-img-caption">{item.name}</div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="t-editorial" style={{ fontWeight: 600, fontSize: "1.4rem", color: "#0D0D0D" }}>
          {item.name}
        </h3>
        <p
          className="mt-1 line-clamp-2 text-sm"
          style={{ fontFamily: "Space Grotesk", fontWeight: 300, color: "#8A7A5E" }}
        >
          {item.description}
        </p>
        <div className="mt-4 flex items-end justify-between">
          <span className="t-num" style={{ fontSize: "1.8rem", color: "#D4A017" }}>
            {fmtPrice(item.price)}
          </span>
          <button onClick={() => cartStore.add(item)} className="btn-outline-gold inline-flex items-center gap-1.5">
            <Plus className="h-3.5 w-3.5" /> Ajouter
          </button>
        </div>
      </div>
    </motion.article>
  );
}

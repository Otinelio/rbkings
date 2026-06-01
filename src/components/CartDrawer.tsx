import { AnimatePresence, motion } from "framer-motion";
import { Crown, Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { cartStore, useCart } from "@/lib/cart-store";
import { WHATSAPP, fmtPrice } from "@/lib/menu-data";

export function CartDrawer() {
  const { items, open } = useCart();
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"Sur place" | "À emporter">("Sur place");
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  const send = () => {
    const lines = items.map((i) => `- ${i.qty} x ${i.name} (${fmtPrice(i.price * i.qty)})`).join("\n");
    const msg = `Bonjour R&B Kings,\nJe souhaite passer la commande suivante :\n\n${lines}\n\nTotal : ${fmtPrice(total)}\nNom : ${name || "—"}\nMode : ${mode}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60]"
            style={{ background: "rgba(13,13,13,0.45)" }}
            onClick={() => cartStore.setOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.45 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col"
            style={{ background: "#FFF8ED", borderLeft: "1px solid #D4A017" }}
          >
            <div
              className="flex items-center justify-between px-6 py-5"
              style={{ background: "#D4A017", color: "#0D0D0D" }}
            >
              <div className="flex items-center gap-2">
                <Crown className="h-5 w-5" />
                <span className="t-num" style={{ fontSize: "1.4rem", letterSpacing: "0.15em" }}>
                  Votre Commande
                </span>
              </div>
              <button onClick={() => cartStore.setOpen(false)} aria-label="Fermer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <p className="t-editorial italic mt-10 text-center" style={{ color: "#8A7A5E", fontSize: "1.15rem" }}>
                  Votre panier est vide
                </p>
              ) : (
                <ul className="space-y-4">
                  {items.map((it) => (
                    <li key={it.id} className="flex items-center gap-3" style={{ borderBottom: "1px solid rgba(212,160,23,0.25)", paddingBottom: "0.85rem" }}>
                      <div className="flex-1">
                        <div className="t-editorial" style={{ fontWeight: 600, fontSize: "1.15rem", color: "#0D0D0D" }}>{it.name}</div>
                        <div className="t-num" style={{ color: "#D4A017", fontSize: "1.15rem" }}>{fmtPrice(it.price * it.qty)}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => cartStore.setQty(it.id, it.qty - 1)} className="rounded border p-1" style={{ borderColor: "#D4A017" }}>
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span style={{ fontFamily: "Space Grotesk", fontWeight: 600, minWidth: 18, textAlign: "center" }}>{it.qty}</span>
                        <button onClick={() => cartStore.setQty(it.id, it.qty + 1)} className="rounded border p-1" style={{ borderColor: "#D4A017" }}>
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 pb-6">
                <div className="mb-4 flex items-center justify-between rounded px-4 py-3" style={{ background: "#D4A017" }}>
                  <span style={{ fontFamily: "Space Grotesk", fontWeight: 600, color: "#0D0D0D", letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.8rem" }}>Total</span>
                  <span className="t-num" style={{ fontSize: "1.8rem", color: "#0D0D0D" }}>{fmtPrice(total)}</span>
                </div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom"
                  className="input-material mb-3"
                />
                <div className="mb-4 flex gap-2">
                  {(["Sur place", "À emporter"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className="flex-1 rounded-full py-2 text-xs"
                      style={{
                        fontFamily: "Space Grotesk",
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        background: mode === m ? "#0D0D0D" : "transparent",
                        color: mode === m ? "#FAF5E4" : "#0D0D0D",
                        border: "1px solid #0D0D0D",
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <button onClick={send} className="btn-dark w-full justify-center">
                  Commander via WhatsApp
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

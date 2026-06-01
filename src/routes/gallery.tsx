import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { GoldDivider, SectionTitle } from "@/components/Ornaments";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — R&B Kings" },
      { name: "description", content: "La galerie de R&B Kings : plats signature, ambiance, rénovation 2025." },
      { property: "og:title", content: "Galerie Royale — R&B Kings" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const IMGS = [
  { src: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1000&q=80", cap: "Fried Rice Royal" },
  { src: "https://images.unsplash.com/photo-1535473895227-bdecb20fb157?w=1000&q=80", cap: "Tilapia Braisée" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&q=80", cap: "Salle principale" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&q=80", cap: "Terrasse chill" },
  { src: "https://images.unsplash.com/photo-1567982047351-76b6f93e38ee?w=1000&q=80", cap: "Jollof Kings" },
  { src: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=1000&q=80", cap: "Poulet Braisé" },
  { src: "https://images.unsplash.com/photo-1546039907-7fa05f864c02?w=1000&q=80", cap: "Bissap maison" },
  { src: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1000&q=80", cap: "Tilapia Frit" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000&q=80", cap: "Tables dressées" },
];

function GalleryPage() {
  const [idx, setIdx] = useState<number | null>(null);

  return (
    <div style={{ background: "#FAF5E4" }}>
      <section className="px-5 pt-14 pb-10 text-center">
        <h1 className="h-serif" style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)" }}>Galerie Royale</h1>
        <p className="t-italic mt-2" style={{ color: "#D4A017", fontSize: "1.2rem" }}>Saveurs · Ambiance · Couronne</p>
        <div className="mt-5 flex justify-center"><GoldDivider /></div>
      </section>

      <section className="px-5 pb-20">
        <div
          className="mx-auto max-w-6xl"
          style={{ columnCount: 3, columnGap: "1rem" }}
        >
          <style>{`@media (max-width: 900px){ .gallery-grid{ column-count: 2 !important; } } @media (max-width: 560px){ .gallery-grid{ column-count: 1 !important; } }`}</style>
          <div className="gallery-grid" style={{ columnCount: "inherit", columnGap: "inherit" }}>
            {IMGS.map((img, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: (i % 6) * 0.07 }}
                className="zoom-img-wrap mb-4 cursor-pointer rounded-xl"
                style={{ breakInside: "avoid", border: "1px solid rgba(212,160,23,0.3)" }}
                onClick={() => setIdx(i)}
              >
                <img src={img.src} alt={img.cap} loading="lazy" className="w-full" style={{ display: "block" }} />
                <div className="zoom-img-caption">
                  <span className="inline-flex items-center gap-2"><Camera className="h-4 w-4" /> {img.cap}</span>
                </div>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Renovation block */}
      <section className="px-5 py-20" style={{ background: "#F2E8D0" }}>
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="Renaissance 2025">R&amp;B Kings a fait peau neuve</SectionTitle>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <div className="badge-gold mb-3">Avant</div>
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000&q=80" alt="Avant" className="w-full rounded-xl" loading="lazy" />
            </div>
            <div>
              <div className="badge-gold mb-3">Après</div>
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&q=80" alt="Après" className="w-full rounded-xl" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {idx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4"
            style={{ background: "rgba(13,13,13,0.92)" }}
            onClick={() => setIdx(null)}
          >
            <button
              className="absolute right-5 top-5 p-2"
              onClick={() => setIdx(null)}
              style={{ color: "#D4A017" }}
            >
              <X className="h-7 w-7" />
            </button>
            <button
              className="absolute left-5 top-1/2 -translate-y-1/2 p-2"
              onClick={(e) => { e.stopPropagation(); setIdx((i) => (i! - 1 + IMGS.length) % IMGS.length); }}
              style={{ color: "#D4A017" }}
            >
              <ChevronLeft className="h-9 w-9" />
            </button>
            <img
              src={IMGS[idx].src}
              alt={IMGS[idx].cap}
              className="max-h-[85vh] max-w-[90vw] rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-5 top-1/2 -translate-y-1/2 p-2"
              onClick={(e) => { e.stopPropagation(); setIdx((i) => (i! + 1) % IMGS.length); }}
              style={{ color: "#D4A017" }}
            >
              <ChevronRight className="h-9 w-9" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

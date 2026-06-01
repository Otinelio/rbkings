import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChevronDown, Crown, MapPin, Phone, Sparkles, Star, Utensils } from "lucide-react";
import { MarqueeStrip, SectionTitle, GoldDivider } from "@/components/Ornaments";
import { AnimatedCounter } from "@/components/ScrollProgress";
import { fmtPrice, WHATSAPP } from "@/lib/menu-data";
import { useSignatures } from "@/lib/menu-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "R&B Kings — Royauté Urban · Restaurant Lomé" },
      { name: "description", content: "Fried Rice Royal, Tilapia Braisée et ambiance chill au cœur de Lomé. Adidoadin, derrière Ramco." },
      { property: "og:title", content: "R&B Kings — Royauté Urban" },
      { property: "og:description", content: "Chill, saveurs, couronne. Restaurant à Lomé, Togo." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const HERO_TITLE = "R&B Kings";

function HomePage() {
  const signatures = useSignatures();

  return (
    <>
      {/* HERO */}
      <section
        className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-5"
        style={{ background: "#0D0D0D" }}
      >
        <img
          src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1800&q=80"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0.95 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,13,13,0.45) 0%, rgba(13,13,13,0.25) 40%, rgba(15,61,46,0.55) 100%)",
          }}
        />
        <Crown
          className="float-crown pointer-events-none absolute"
          style={{ color: "#D4A017", opacity: 0.18, width: "min(60vw, 700px)", height: "auto", top: "5%", left: "50%", transform: "translateX(-50%)" }}
          strokeWidth={0.8}
        />

        <div className="relative z-10 max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="t-num mb-6 flex items-center justify-center gap-2"
            style={{ color: "#D4A017", letterSpacing: "0.3em", fontSize: "0.9rem" }}
          >
            <Crown className="h-3.5 w-3.5" /> Restaurant · Lomé Togo
          </motion.div>

          <h1
            className="h-display"
            style={{ fontSize: "clamp(3rem, 9vw, 7.5rem)", fontWeight: 900, lineHeight: 1, perspective: 800, color: "#FAF5E4", textShadow: "0 4px 30px rgba(0,0,0,0.55)" }}
          >
            {HERO_TITLE.split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 60, rotateX: -40 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: i * 0.06, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : undefined, color: "#FAF5E4" }}
              >
                {ch}
              </motion.span>
            ))}
          </h1>

          <div className="mt-6 flex justify-center"><GoldDivider /></div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: HERO_TITLE.length * 0.06 + 0.3, duration: 0.8 }}
            className="t-italic mt-6"
            style={{ fontSize: "clamp(1.1rem, 2vw, 1.6rem)", letterSpacing: "0.04em", color: "#F7E7C4" }}
          >
            Royauté Urban. Chill. Saveurs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: HERO_TITLE.length * 0.06 + 0.5, duration: 0.6 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Link to="/menu" className="btn-gold">Voir le Menu</Link>
            <Link to="/reserve" className="btn-dark">Réserver</Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <ChevronDown style={{ color: "#D4A017" }} className="h-7 w-7" />
        </motion.div>
      </section>

      <MarqueeStrip />

      {/* WHY KINGS */}
      <section className="px-5 py-24" style={{ background: "#FFF8ED" }}>
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="Pourquoi R&B Kings">Une nouvelle ère royale</SectionTitle>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Star, value: 71, suffix: "+", label: "Avis Google", desc: "Une communauté qui revient pour les saveurs et l'ambiance." },
              { icon: Sparkles, value: 2025, suffix: "", label: "Rénové", desc: "Un nouveau décor, une nouvelle énergie, la même couronne." },
              { icon: Utensils, value: 12, suffix: "+", label: "Plats signature", desc: "Fried Rice Royal, Tilapia Braisée, Jollof Kings." },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="card-royal p-7 text-center"
              >
                <div
                  className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full"
                  style={{ background: "#FFF3CC" }}
                >
                  <s.icon className="h-5 w-5" style={{ color: "#D4A017" }} />
                </div>
                <div className="mb-1"><AnimatedCounter to={s.value} suffix={s.suffix} /></div>
                <div className="h-serif mb-2" style={{ fontSize: "1.3rem" }}>{s.label}</div>
                <p className="text-sm" style={{ fontFamily: "Space Grotesk", color: "#8A7A5E" }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="relative px-5 py-24 overflow-hidden" style={{ background: "#0F3D2E" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(212,160,23,0.18) 0%, transparent 60%), radial-gradient(ellipse at bottom right, rgba(180,69,31,0.25) 0%, transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <div className="mx-auto" style={{ height: 3, width: 60, background: "#F0C842" }} />
            <div className="t-num mt-4" style={{ color: "#F0C842", fontSize: "0.95rem", letterSpacing: "0.25em" }}>
              Spécialités Maison
            </div>
            <h2 className="h-serif mt-3" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "#FAF5E4" }}>
              Les Plats du Roi
            </h2>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {signatures.map((d, i) => (
              <motion.article
                key={d.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="card-royal overflow-hidden"
              >
                <div className="zoom-img-wrap relative" style={{ height: 280 }}>
                  <img src={d.image} alt={d.name} className="h-full w-full object-cover" loading="lazy" />
                  <span className="badge-gold absolute left-4 top-4" style={{ position: "absolute" }}>SIGNATURE</span>
                </div>
                <div className="p-6">
                  <h3 className="t-editorial" style={{ fontWeight: 600, fontSize: "1.5rem", color: "#0D0D0D" }}>{d.name}</h3>
                  <p className="mt-1.5 text-sm" style={{ color: "#8A7A5E", fontFamily: "Space Grotesk" }}>{d.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="t-num" style={{ fontSize: "1.8rem", color: "#D4A017" }}>{fmtPrice(d.price)}</span>
                    <a
                      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Bonjour R&B Kings, je souhaite commander : ${d.name}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline-gold"
                    >
                      Commander
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* AMBIANCE */}
      <section className="relative px-5 py-24 overflow-hidden" style={{ background: "linear-gradient(135deg, #B4451F 0%, #E08B5F 100%)" }}>
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&q=80"
                alt="Ambiance R&B Kings"
                className="w-full rounded-xl object-cover"
                style={{ aspectRatio: "4/5", boxShadow: "0 30px 60px -20px rgba(13,13,13,0.55)" }}
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div style={{ height: 3, width: 60, background: "#FAF5E4" }} />
              <h2 className="h-serif mt-4" style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)", color: "#FAF5E4" }}>Un cadre, une couronne</h2>
              <p className="t-editorial mt-6 italic" style={{ fontSize: "1.6rem", color: "#FFF3CC", lineHeight: 1.4 }}>
                « Un cadre chill, un service de roi. »
              </p>
              <p className="mt-6" style={{ fontFamily: "Space Grotesk", color: "#FAF5E4", lineHeight: 1.7 }}>
                R&amp;B Kings a fait peau neuve en 2025. Lumière chaude, accents dorés, terrasse posée : tout est pensé pour vivre l'instant comme il se doit. Une royauté urbaine, à Lomé.
              </p>
              <ul className="mt-7 space-y-3 text-sm" style={{ fontFamily: "Space Grotesk", color: "#FAF5E4" }}>
                <li className="flex items-center gap-3"><Utensils className="h-4 w-4" style={{ color: "#F0C842" }} /> Cuisine signature, ingrédients frais</li>
                <li className="flex items-center gap-3"><Star className="h-4 w-4" style={{ color: "#F0C842" }} /> Note 3.4★ · 71 avis Google</li>
                <li className="flex items-center gap-3"><MapPin className="h-4 w-4" style={{ color: "#F0C842" }} /> Adidoadin, derrière Ramco · Lomé</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RESERVE CTA */}
      <section className="px-5 py-20 text-center" style={{ background: "#0D0D0D" }}>
        <div className="mx-auto max-w-2xl">
          <Crown className="mx-auto mb-5 h-10 w-10" style={{ color: "#D4A017" }} strokeWidth={1.4} />
          <h2 className="h-serif" style={{ color: "#FAF5E4", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Réservez Votre Table
          </h2>
          <p className="t-editorial mt-3 italic" style={{ color: "#D4A017", fontSize: "1.3rem" }}>
            Une expérience royale vous attend
          </p>
          <div className="mt-7"><Link to="/reserve" className="btn-gold">Réserver maintenant</Link></div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="px-5 py-24" style={{ background: "#FAF5E4" }}>
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="Nous Trouver">Adidoadin, Lomé</SectionTitle>
          <div className="grid gap-7 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl" style={{ boxShadow: "0 20px 50px -30px rgba(184,134,11,0.45)" }}>
              <iframe
                title="R&B Kings Map"
                src="https://maps.google.com/maps?q=Lome%20Adidoadin&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%" height="380" style={{ border: 0 }} loading="lazy"
              />
            </div>
            <div
              className="card-royal p-7"
              style={{ borderLeft: "4px solid #D4A017", borderRight: "1px solid rgba(212,160,23,0.35)" }}
            >
              <Crown className="mb-3 h-7 w-7" style={{ color: "#D4A017" }} />
              <h3 className="h-serif" style={{ fontSize: "1.6rem" }}>R&amp;B Kings</h3>
              <ul className="mt-5 space-y-4" style={{ fontFamily: "Space Grotesk", color: "#2D2D2D" }}>
                <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5" style={{ color: "#D4A017" }} /> Adidoadin, derrière Supermarché Ramco, Lomé, Togo</li>
                <li className="flex items-center gap-3"><Phone className="h-5 w-5" style={{ color: "#D4A017" }} /> <a href="tel:+22890758686">+228 90 75 86 86</a></li>
                <li className="flex items-center gap-3"><Star className="h-5 w-5" style={{ color: "#D4A017" }} /> 3.4 / 5 — 71 avis Google</li>
              </ul>
              <div className="mt-6">
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="btn-gold">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

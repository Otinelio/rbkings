import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Crown, Heart, Sparkles, Utensils } from "lucide-react";
import { GoldDivider, SectionTitle } from "@/components/Ornaments";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Notre Histoire — R&B Kings" },
      { name: "description", content: "L'histoire de R&B Kings, restaurant à Lomé, et la philosophie Royauté Urban." },
      { property: "og:title", content: "Notre Histoire — R&B Kings" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div style={{ background: "#FAF5E4" }}>
      <section className="px-5 pt-14 pb-10 text-center">
        <h1 className="h-display" style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)", fontWeight: 900 }}>
          Notre Histoire
        </h1>
        <div className="mt-5 flex justify-center"><GoldDivider /></div>
        <p className="t-italic mt-5" style={{ color: "#2D2D2D", fontSize: "1.2rem" }}>
          De Adidoadin à la couronne urbaine
        </p>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1100&q=80"
              alt="Intérieur R&B Kings"
              loading="lazy"
              className="w-full rounded-xl"
              style={{ transform: "rotate(-1deg)", boxShadow: "0 30px 60px -30px rgba(184,134,11,0.5)" }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2 className="h-serif" style={{ fontSize: "clamp(2rem, 3.6vw, 2.8rem)" }}>Royauté Urban, depuis Lomé</h2>
            <p className="mt-5" style={{ fontFamily: "Space Grotesk", color: "#2D2D2D", lineHeight: 1.8 }}>
              R&amp;B Kings est né à Adidoadin, derrière le Supermarché Ramco, sur le petit pavé qui mène à l'Université FIMAC. Une adresse de quartier, devenue un repère royal pour ceux qui cherchent à la fois la chaleur d'une cuisine soignée et l'énergie urbaine de Lomé.
            </p>
            <p className="mt-4" style={{ fontFamily: "Space Grotesk", color: "#2D2D2D", lineHeight: 1.8 }}>
              En 2025, la maison a fait peau neuve : nouveau décor, lumière chaude, accents dorés, service plus précis. La vision n'a pas changé — offrir à chaque client une expérience royale, sans façon. Du Fried Rice Royal au Tilapia Braisée, chaque plat porte la couronne.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-20 text-center" style={{ background: "#F2E8D0", position: "relative", overflow: "hidden" }}>
        <Crown
          className="pointer-events-none absolute"
          style={{ color: "#D4A017", opacity: 0.12, width: 400, height: "auto", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
          strokeWidth={0.8}
        />
        <p
          className="t-editorial relative mx-auto max-w-3xl italic"
          style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)", color: "#0D0D0D", lineHeight: 1.4 }}
        >
          « Une couronne ne se mérite pas. Elle se goûte. »
        </p>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="Nos valeurs">Trois principes de la maison</SectionTitle>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Utensils, title: "Saveur d'abord", desc: "Des produits frais, des épices maîtrisées, une cuisine qui respecte chaque ingrédient." },
              { icon: Heart, title: "Service de roi", desc: "Une attention sincère, un accueil chaleureux, un cadre soigné pour chaque visite." },
              { icon: Sparkles, title: "Énergie urbaine", desc: "L'âme de Lomé, sa musique, son tempo. Un lieu où l'on revient pour vibrer." },
            ].map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="card-royal p-7"
                style={{ borderTop: "3px solid #D4A017" }}
              >
                <v.icon className="mb-4 h-8 w-8" style={{ color: "#D4A017" }} strokeWidth={1.6} />
                <h3 className="h-serif" style={{ fontSize: "1.4rem" }}>{v.title}</h3>
                <p className="mt-3 text-sm" style={{ fontFamily: "Space Grotesk", color: "#8A7A5E", lineHeight: 1.7 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

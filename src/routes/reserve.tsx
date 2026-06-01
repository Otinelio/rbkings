import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { CalendarDays, Clock3, Crown, Users } from "lucide-react";
import { GoldDivider } from "@/components/Ornaments";
import { WHATSAPP } from "@/lib/menu-data";

export const Route = createFileRoute("/reserve")({
  head: () => ({
    meta: [
      { title: "Réserver — R&B Kings" },
      { name: "description", content: "Réservez votre table à R&B Kings. Confirmation immédiate via WhatsApp." },
      { property: "og:title", content: "Réserver une table — R&B Kings" },
      { property: "og:url", content: "/reserve" },
    ],
    links: [{ rel: "canonical", href: "/reserve" }],
  }),
  component: ReservePage,
});

const TIMES = ["11:00", "12:00", "13:00", "14:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
const GUESTS = [1, 2, 3, 4, 5, 6];

const TITLE = "Réservez";

function ReservePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [reqs, setReqs] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = `Bonjour R&B Kings,\nJe souhaite réserver une table.\n\nNom : ${name}\nTéléphone : ${phone}\nDate : ${date}\nHeure : ${time}\nNombre de personnes : ${guests}\nDemandes spéciales : ${reqs || "Aucune"}\n\nMerci de confirmer.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`, "_blank");
  };

  return (
    <div style={{ background: "#FAF5E4" }}>
      <section className="px-5 pt-14 pb-8 text-center">
        <Crown className="mx-auto mb-4 h-9 w-9" style={{ color: "#D4A017" }} strokeWidth={1.4} />
        <h1 className="h-display" style={{ fontSize: "clamp(2.6rem, 6vw, 4.5rem)", fontWeight: 900 }}>
          {TITLE.split("").map((c, i) => (
            <motion.span key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.5 }} style={{ display: "inline-block" }}>
              {c}
            </motion.span>
          ))}
          <span> votre table</span>
        </h1>
        <div className="mt-5 flex justify-center"><GoldDivider /></div>
        <p className="t-italic mt-4" style={{ color: "#2D2D2D", fontSize: "1.15rem" }}>Une expérience royale, sur réservation</p>
      </section>

      <section className="px-5 pb-16">
        <form
          onSubmit={submit}
          className="mx-auto max-w-2xl p-8 md:p-10"
          style={{
            background: "#FFF8ED",
            borderLeft: "4px solid #D4A017",
            borderRadius: "1rem",
            boxShadow: "0 25px 50px -30px rgba(184,134,11,0.45)",
          }}
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="t-num block" style={{ color: "#D4A017", fontSize: "0.9rem", letterSpacing: "0.2em" }}>Nom complet</label>
              <input className="input-material mt-1" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label className="t-num block" style={{ color: "#D4A017", fontSize: "0.9rem", letterSpacing: "0.2em" }}>Téléphone</label>
              <input className="input-material mt-1" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>
            <div>
              <label className="t-num block" style={{ color: "#D4A017", fontSize: "0.9rem", letterSpacing: "0.2em" }}>
                <CalendarDays className="mr-1 inline h-4 w-4" /> Date
              </label>
              <input className="input-material mt-1" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </div>
            <div className="md:col-span-2">
              <label className="t-num block" style={{ color: "#D4A017", fontSize: "0.9rem", letterSpacing: "0.2em" }}>
                <Clock3 className="mr-1 inline h-4 w-4" /> Heure
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {TIMES.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTime(t)}
                    className="rounded-full px-3 py-1.5 text-sm"
                    style={{
                      background: time === t ? "#D4A017" : "transparent",
                      color: time === t ? "#0D0D0D" : "#2D2D2D",
                      border: "1px solid #D4A017",
                      fontFamily: "Space Grotesk",
                      fontWeight: 500,
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="t-num block" style={{ color: "#D4A017", fontSize: "0.9rem", letterSpacing: "0.2em" }}>
                <Users className="mr-1 inline h-4 w-4" /> Personnes
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {GUESTS.map((g) => (
                  <button
                    type="button"
                    key={g}
                    onClick={() => setGuests(g)}
                    className="t-num rounded-full px-4 py-1.5"
                    style={{
                      background: guests === g ? "#0D0D0D" : "transparent",
                      color: guests === g ? "#FAF5E4" : "#0D0D0D",
                      border: "1px solid #0D0D0D",
                      fontSize: "1rem",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {g}
                    {g === 6 ? "+" : ""}
                  </button>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="t-num block" style={{ color: "#D4A017", fontSize: "0.9rem", letterSpacing: "0.2em" }}>Demandes spéciales</label>
              <textarea rows={3} className="input-material mt-1" value={reqs} onChange={(e) => setReqs(e.target.value)} placeholder="Allergies, occasion spéciale..." />
            </div>
          </div>
          <button type="submit" className="btn-gold mt-8 w-full justify-center" style={{ fontFamily: "Bebas Neue", letterSpacing: "0.2em", fontSize: "1rem" }}>
            Confirmer via WhatsApp
          </button>
        </form>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {[
            { icon: CalendarDays, title: "Réservez tôt", desc: "Les soirs de week-end sont chargés. Réservez 24h à l'avance." },
            { icon: Users, title: "Groupes 7+", desc: "Pour les grandes tablées, contactez-nous directement via WhatsApp." },
            { icon: Crown, title: "Occasions spéciales", desc: "Précisez l'événement, nous mettons la couronne." },
          ].map((t, i) => (
            <div key={i} className="rounded-xl p-6" style={{ background: "#F2E8D0" }}>
              <t.icon className="mb-3 h-6 w-6" style={{ color: "#D4A017" }} />
              <h3 className="h-serif" style={{ fontSize: "1.2rem" }}>{t.title}</h3>
              <p className="mt-2 text-sm" style={{ fontFamily: "Space Grotesk", color: "#2D2D2D" }}>{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

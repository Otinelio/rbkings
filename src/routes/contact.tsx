import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, Crown, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { GoldDivider } from "@/components/Ornaments";
import { WHATSAPP } from "@/lib/menu-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — R&B Kings" },
      { name: "description", content: "Contactez R&B Kings à Lomé : adresse, horaires, WhatsApp, réseaux." },
      { property: "og:title", content: "Contact — R&B Kings" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Bonjour R&B Kings,\n\nNom : ${name}\nTéléphone : ${phone}\n\nMessage :\n${msg}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div style={{ background: "#FAF5E4" }}>
      <section className="px-5 pt-14 pb-10 text-center">
        <h1 className="h-serif" style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)" }}>Nous Trouver</h1>
        <p className="t-italic mt-2" style={{ color: "#D4A017", fontSize: "1.2rem" }}>À Adidoadin, Lomé</p>
        <div className="mt-5 flex justify-center"><GoldDivider /></div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2">
          <div className="card-royal p-7">
            <Crown className="mb-4 h-8 w-8" style={{ color: "#D4A017" }} />
            <h2 className="h-serif" style={{ fontSize: "1.7rem" }}>R&amp;B Kings</h2>
            <ul className="mt-6 space-y-4" style={{ fontFamily: "Space Grotesk", color: "#2D2D2D" }}>
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 flex-shrink-0" style={{ color: "#D4A017" }} /> Adidoadin, derrière Supermarché Ramco, sur le petit pavé vers l'Université FIMAC, Lomé, Togo</li>
              <li className="flex items-center gap-3"><Clock className="h-5 w-5" style={{ color: "#D4A017" }} /> Tous les jours · 11h00 – 23h00</li>
              <li className="flex items-center gap-3"><Phone className="h-5 w-5" style={{ color: "#D4A017" }} /> <a href="tel:+22890758686">+228 90 75 86 86</a></li>
              <li className="flex items-center gap-3"><MessageCircle className="h-5 w-5" style={{ color: "#D4A017" }} /> <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">WhatsApp direct</a></li>
              <li className="flex items-center gap-3"><Instagram className="h-5 w-5" style={{ color: "#D4A017" }} /> @r.b_kings · TikTok @r.bkings</li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-xl" style={{ boxShadow: "0 20px 50px -30px rgba(184,134,11,0.5)" }}>
            <iframe
              title="Carte"
              src="https://maps.google.com/maps?q=Lome%20Adidoadin&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%" height="100%" style={{ border: 0, minHeight: 420 }} loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="px-5 pb-24">
        <div
          className="mx-auto max-w-2xl p-8 md:p-10"
          style={{
            background: "rgba(255,248,237,0.7)",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(212,160,23,0.35)",
            borderRadius: "1rem",
            boxShadow: "0 20px 50px -30px rgba(184,134,11,0.4)",
          }}
        >
          <h2 className="h-serif text-center" style={{ fontSize: "1.8rem" }}>Envoyez-nous un message</h2>
          <form onSubmit={send} className="mt-7 space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest" style={{ fontFamily: "Space Grotesk", fontWeight: 500, color: "#2D2D2D", letterSpacing: "0.15em" }}>Nom</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required className="input-material mt-1" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest" style={{ fontFamily: "Space Grotesk", fontWeight: 500, color: "#2D2D2D", letterSpacing: "0.15em" }}>Téléphone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} required className="input-material mt-1" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest" style={{ fontFamily: "Space Grotesk", fontWeight: 500, color: "#2D2D2D", letterSpacing: "0.15em" }}>Message</label>
              <textarea value={msg} onChange={(e) => setMsg(e.target.value)} required rows={4} className="input-material mt-1" />
            </div>
            <button type="submit" className="btn-dark w-full justify-center" style={{ fontFamily: "Bebas Neue", letterSpacing: "0.2em", fontSize: "1rem" }}>
              Envoyer via WhatsApp
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

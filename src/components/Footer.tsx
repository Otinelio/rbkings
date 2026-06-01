import { Link } from "@tanstack/react-router";
import { Crown, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer
      style={{
        background: "#0D0D0D",
        color: "#FAF5E4",
        borderTop: "2px solid #D4A017",
        marginTop: "4rem",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Crown className="h-7 w-7" style={{ color: "#D4A017" }} />
              <span className="h-display text-xl" style={{ color: "#D4A017", fontWeight: 700 }}>
                R&amp;B Kings
              </span>
            </div>
            <p className="t-editorial italic" style={{ color: "rgba(250,245,228,0.7)", fontSize: "1.1rem" }}>
              Royauté Urban. Lomé, Togo.
            </p>
          </div>

          <div>
            <h4 className="h-serif mb-4" style={{ color: "#D4A017", fontSize: "1.2rem" }}>Liens</h4>
            <ul className="space-y-2 text-sm" style={{ fontFamily: "Space Grotesk" }}>
              <li><Link to="/menu" style={{ color: "rgba(250,245,228,0.85)" }}>Menu</Link></li>
              <li><Link to="/about" style={{ color: "rgba(250,245,228,0.85)" }}>Histoire</Link></li>
              <li><Link to="/gallery" style={{ color: "rgba(250,245,228,0.85)" }}>Galerie</Link></li>
              <li><Link to="/reserve" style={{ color: "rgba(250,245,228,0.85)" }}>Réserver</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="h-serif mb-4" style={{ color: "#D4A017", fontSize: "1.2rem" }}>Contact</h4>
            <ul className="space-y-3 text-sm" style={{ fontFamily: "Space Grotesk", color: "rgba(250,245,228,0.85)" }}>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4" style={{ color: "#D4A017" }} /> Adidoadin, derrière Ramco, Lomé</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" style={{ color: "#D4A017" }} /> +228 90 75 86 86</li>
              <li className="flex items-center gap-2"><MessageCircle className="h-4 w-4" style={{ color: "#D4A017" }} /> <a href="https://wa.me/22890758686">WhatsApp</a></li>
              <li className="flex items-center gap-2"><Instagram className="h-4 w-4" style={{ color: "#D4A017" }} /> @r.b_kings</li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-6 text-center"
          style={{
            borderTop: "1px solid rgba(212,160,23,0.25)",
            fontFamily: "Space Grotesk",
            fontWeight: 300,
            fontSize: "0.8rem",
            color: "rgba(250,245,228,0.5)",
          }}
        >
          © {new Date().getFullYear()} R&amp;B Kings — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}

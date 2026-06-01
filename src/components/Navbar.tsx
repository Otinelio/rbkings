import { Link, useLocation } from "@tanstack/react-router";
import { Crown, Menu as MenuIcon, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "Histoire" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "#FAF5E4",
        borderBottom: "1px solid #D4A017",
        boxShadow: scrolled ? "0 8px 28px -20px rgba(184,134,11,0.55)" : "none",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <Crown className="h-7 w-7" style={{ color: "#D4A017" }} strokeWidth={1.6} />
          <span className="h-display text-lg md:text-xl" style={{ fontWeight: 700 }}>
            R&amp;B Kings
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="nav-link"
              activeProps={{ "data-status": "active" } as never}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link to="/reserve" className="btn-gold">
            Réserver
          </Link>
        </div>

        <button
          aria-label="Menu"
          className="md:hidden"
          onClick={() => setOpen(true)}
          style={{ color: "#0D0D0D" }}
        >
          <MenuIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0"
            style={{ background: "rgba(13,13,13,0.4)" }}
            onClick={() => setOpen(false)}
          />
          <aside
            className="absolute right-0 top-0 h-full w-[78%] max-w-xs p-6"
            style={{
              background: "#FAF5E4",
              borderLeft: "1px solid #D4A017",
              animation: "slideInRight 0.3s ease",
            }}
          >
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="h-6 w-6" style={{ color: "#D4A017" }} />
                <span className="h-display text-base" style={{ fontWeight: 700 }}>R&amp;B Kings</span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Fermer">
                <X className="h-6 w-6" style={{ color: "#0D0D0D" }} />
              </button>
            </div>
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="block py-3"
                    style={{
                      fontFamily: "Space Grotesk",
                      fontWeight: 500,
                      color: "#2D2D2D",
                      borderBottom: "1px solid rgba(212,160,23,0.3)",
                    }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/reserve" className="btn-gold mt-6 w-full justify-center">
              Réserver
            </Link>
          </aside>
        </div>
      )}
    </header>
  );
}

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { CartDrawer } from "../components/CartDrawer";
import { ScrollProgress } from "../components/ScrollProgress";
import { LoadingScreen } from "../components/LoadingScreen";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "#FAF5E4" }}>
      <div className="max-w-md text-center">
        <h1 className="h-display" style={{ fontSize: "5rem", color: "#D4A017" }}>404</h1>
        <h2 className="h-serif mt-2" style={{ fontSize: "1.4rem" }}>Page introuvable</h2>
        <p className="mt-2 t-editorial italic" style={{ color: "#8A7A5E" }}>
          Cette page n'existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-gold">Retour à l'accueil</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: "#FAF5E4" }}>
      <div className="max-w-md text-center">
        <h1 className="h-serif" style={{ fontSize: "1.6rem" }}>Cette page n'a pas pu se charger</h1>
        <p className="mt-2 t-editorial italic" style={{ color: "#8A7A5E" }}>
          Une erreur est survenue. Réessayez ou retournez à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-gold">Réessayer</button>
          <a href="/" className="btn-outline-gold">Accueil</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "R&B Kings — Royauté Urban · Restaurant Lomé, Togo" },
      { name: "description", content: "R&B Kings, restaurant à Lomé (Adidoadin, derrière Ramco). Fried Rice Royal, Tilapia Braisée, ambiance chill, service de roi." },
      { name: "theme-color", content: "#D4A017" },
      { property: "og:title", content: "R&B Kings — Royauté Urban" },
      { property: "og:description", content: "Restaurant à Lomé. Chill, saveurs, couronne." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "R&B Kings" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Serif+Display:ital@0;1&family=Space+Grotesk:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Bebas+Neue&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function LayoutInner() {
  const { pathname } = useLocation();
  const standalone = pathname.startsWith("/table/") || pathname.startsWith("/reception") || pathname.startsWith("/admin");

  if (standalone) {
    return <Outlet />;
  }

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [showLoader, setShowLoader] = useState(true);
  const onLoaderComplete = useCallback(() => setShowLoader(false), []);

  useEffect(() => {
    document.body.style.overflow = showLoader ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showLoader]);

  return (
    <QueryClientProvider client={queryClient}>
      <LayoutInner />
      <AnimatePresence>{showLoader && <LoadingScreen key="loader" onComplete={onLoaderComplete} />}</AnimatePresence>
    </QueryClientProvider>
  );
}

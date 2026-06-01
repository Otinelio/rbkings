import { Crown } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const MIN_DURATION_MS = 1800;

type Props = {
  onComplete: () => void;
};

export function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    let raf = 0;
    let timeoutId = 0;

    const tick = () => {
      const elapsed = Date.now() - start;
      const eased = Math.min(92, (elapsed / MIN_DURATION_MS) * 100);
      setProgress(eased);
      if (elapsed < MIN_DURATION_MS) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = () => {
      setProgress(100);
      const remaining = Math.max(0, MIN_DURATION_MS - (Date.now() - start));
      timeoutId = window.setTimeout(onComplete, remaining + 400);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timeoutId);
      window.removeEventListener("load", finish);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      aria-live="polite"
      aria-busy="true"
      aria-label="Chargement de R&B Kings"
    >
      <div
        className="loading-screen__glow"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(212,160,23,0.35) 0%, transparent 65%)",
        }}
      />
      <Crown
        className="float-crown loading-screen__crown"
        style={{ color: "#D4A017", width: 72, height: 72 }}
        strokeWidth={1.4}
        aria-hidden
      />
      <h1 className="h-display loading-screen__title">R&amp;B Kings</h1>
      <p className="loading-screen__tagline t-italic">Royauté Urban</p>
      <div className="loading-screen__bar-wrap">
        <div className="loading-screen__bar" style={{ width: `${progress}%` }} />
      </div>
      <p className="loading-screen__hint t-num">Chargement…</p>
    </motion.div>
  );
}

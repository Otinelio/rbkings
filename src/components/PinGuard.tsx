import { useState } from "react";
import { Crown, Lock } from "lucide-react";

export function PinGuard({ pin, label, children }: { pin: string; label: string; children: React.ReactNode }) {
  const [val, setVal] = useState("");
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState(false);

  if (ok) return <>{children}</>;

  return (
    <div className="flex min-h-screen items-center justify-center px-5" style={{ background: "#FAF5E4" }}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (val === pin) setOk(true);
          else { setErr(true); setTimeout(() => setErr(false), 1500); }
        }}
        className="w-full max-w-sm p-8 text-center"
        style={{ background: "#FFF8ED", border: "1px solid #D4A017", borderRadius: "1rem", boxShadow: "0 25px 50px -30px rgba(184,134,11,0.5)" }}
      >
        <Crown className="mx-auto mb-4 h-10 w-10" style={{ color: "#D4A017" }} strokeWidth={1.4} />
        <h1 className="h-serif" style={{ fontSize: "1.6rem" }}>{label}</h1>
        <p className="t-italic mt-1" style={{ color: "#8A7A5E", fontSize: "1rem" }}>Entrez votre code PIN</p>

        <div className="mt-6 flex items-center gap-2 border-b" style={{ borderColor: "#D4A017" }}>
          <Lock className="h-4 w-4" style={{ color: "#D4A017" }} />
          <input
            type="password"
            inputMode="numeric"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="flex-1 bg-transparent py-3 text-center text-2xl outline-none"
            style={{ fontFamily: "Bebas Neue", letterSpacing: "0.4em", color: "#0D0D0D" }}
            placeholder="• • • •"
            autoFocus
          />
        </div>

        {err && <div className="mt-3 text-sm" style={{ color: "#C0392B", fontFamily: "Space Grotesk" }}>Code incorrect</div>}

        <button type="submit" className="btn-gold mt-6 w-full justify-center">Entrer</button>
      </form>
    </div>
  );
}

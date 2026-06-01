import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { h as Crown, L as Lock } from "../_libs/lucide-react.mjs";
function PinGuard({ pin, label, children }) {
  const [val, setVal] = reactExports.useState("");
  const [ok, setOk] = reactExports.useState(false);
  const [err, setErr] = reactExports.useState(false);
  if (ok) return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center px-5", style: { background: "#FAF5E4" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: (e) => {
        e.preventDefault();
        if (val === pin) setOk(true);
        else {
          setErr(true);
          setTimeout(() => setErr(false), 1500);
        }
      },
      className: "w-full max-w-sm p-8 text-center",
      style: { background: "#FFF8ED", border: "1px solid #D4A017", borderRadius: "1rem", boxShadow: "0 25px 50px -30px rgba(184,134,11,0.5)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "mx-auto mb-4 h-10 w-10", style: { color: "#D4A017" }, strokeWidth: 1.4 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h-serif", style: { fontSize: "1.6rem" }, children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-italic mt-1", style: { color: "#8A7A5E", fontSize: "1rem" }, children: "Entrez votre code PIN" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center gap-2 border-b", style: { borderColor: "#D4A017" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4", style: { color: "#D4A017" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "password",
              inputMode: "numeric",
              value: val,
              onChange: (e) => setVal(e.target.value),
              className: "flex-1 bg-transparent py-3 text-center text-2xl outline-none",
              style: { fontFamily: "Bebas Neue", letterSpacing: "0.4em", color: "#0D0D0D" },
              placeholder: "• • • •",
              autoFocus: true
            }
          )
        ] }),
        err && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-sm", style: { color: "#C0392B", fontFamily: "Space Grotesk" }, children: "Code incorrect" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn-gold mt-6 w-full justify-center", children: "Entrer" })
      ]
    }
  ) });
}
export {
  PinGuard as P
};

/* ─── LOGO oficial de BetterAI (SVG en /public) ───
   - Por defecto: icono + texto "BetterAI" en horizontal (navbar).
   - full: logo completo vertical con lema (footer).
   - light: fondo oscuro (true) o claro (false). */
export default function Logo({ light = false, size = 38, full = false }) {
  if (full) {
    return (
      <img
        src={light ? "/betterai-logo-fondo-oscuro.svg" : "/betterai-logo-fondo-claro.svg"}
        alt="BetterAI — Never miss an opportunity"
        width={170}
        style={{ display: "block", height: "auto" }}
      />
    );
  }

  const textBetter = light ? "#3AA898" : "#17675C";
  const textAI     = light ? "#FFFFFF" : "#17181C";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <img src="/betterai-icono.svg" alt="" aria-hidden="true" height={size} style={{ display: "block", width: "auto", height: size }} />
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: size * 0.6, letterSpacing: "-0.4px", lineHeight: 1 }}>
        <span style={{ color: textBetter }}>Better</span>
        <span style={{ color: textAI }}>AI</span>
      </span>
    </div>
  );
}

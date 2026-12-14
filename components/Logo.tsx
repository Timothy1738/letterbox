import { DOVE_BODY, DOVE_INK, LOGO_VIEWBOX, SEAL_CENTER, SEAL_EDGE } from "./logo-paths";

// The dove logo. Its colours come from CSS variables (--logo-ink, --logo-body)
// set in globals.css, so it changes automatically between light and dark mode.

export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={LOGO_VIEWBOX}
      role="img"
      aria-label="Letterbox logo: a dove carrying a sealed letter"
      style={{ display: "block", width: "100%", height: "auto" }}
    >
      <path d={DOVE_BODY} style={{ fill: "var(--logo-body)" }} />
      <path d={DOVE_INK} fillRule="evenodd" style={{ fill: "var(--logo-ink)" }} />
      <Seal />
    </svg>
  );
}

/** The oxblood wax seal on the letter. Also used by HeroScene. */
export function Seal() {
  return (
    <>
      <path d={SEAL_EDGE} fill="#7a1e2c" />
      <circle cx={SEAL_CENTER.x} cy={SEAL_CENTER.y} r={SEAL_CENTER.ring} fill="none" stroke="#5e1520" strokeWidth={3} />
    </>
  );
}

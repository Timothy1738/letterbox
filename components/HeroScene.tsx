import { Seal } from "./Logo";
import { DOVE_BODY, DOVE_INK, LOGO_VIEWBOX } from "./logo-paths";

// The arched window at dawn, its frame shaped like a cross, with the dove flying in.
// Every colour is a CSS variable (--sky1, --sun, --h1 ...) defined in globals.css,
// so the same drawing becomes "before dawn" in dark mode.

export default function HeroScene() {
  // Nine sun rays around the half circle above the horizon
  const rays = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI + ((i + 1) * Math.PI) / 10;
    return {
      x1: 200 + Math.cos(a) * 70,
      y1: 350 + Math.sin(a) * 70,
      x2: 200 + Math.cos(a) * 120,
      y2: 350 + Math.sin(a) * 120,
    };
  });

  return (
    <svg className="scene" viewBox="0 0 400 520" role="img" aria-label="An arched window at dawn, its frame shaped like a cross, with a dove flying in carrying a letter">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--sky1)" }} />
          <stop offset="1" style={{ stopColor: "var(--sky2)" }} />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" style={{ stopColor: "var(--sun)" }} stopOpacity={0.9} />
          <stop offset="1" style={{ stopColor: "var(--sun)" }} stopOpacity={0} />
        </radialGradient>
        <clipPath id="arch">
          <path d="M40 500V200A160 160 0 0 1 360 200V500Z" />
        </clipPath>
      </defs>

      {/* Everything inside the window shape */}
      <g clipPath="url(#arch)">
        <rect width={400} height={520} fill="url(#sky)" />
        <circle cx={200} cy={350} r={170} fill="url(#glow)" />
        <circle cx={200} cy={350} r={52} style={{ fill: "var(--sun)" }} />
        {rays.map((r, i) => (
          <line key={i} {...r} style={{ stroke: "var(--sun)" }} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
        ))}
        <path d="M40 362C110 328 180 352 250 334C300 322 335 336 360 330V520H40Z" style={{ fill: "var(--h1)" }} />
        <rect x={40} y={378} width={320} height={34} style={{ fill: "var(--lake)" }} />
        <path d="M180 390h40M170 400h60M188 408h24" style={{ stroke: "var(--sun)" }} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
        <path d="M40 412C100 396 160 418 220 404C280 392 330 408 360 402V520H40Z" style={{ fill: "var(--h2)" }} />
        <path d="M40 452C120 432 200 458 280 442C320 435 345 442 360 440V520H40Z" style={{ fill: "var(--h3)" }} />
      </g>

      {/* The window frame: the mullions form a cross */}
      <path d="M200 44V500M40 262H360" style={{ stroke: "var(--frame)" }} strokeWidth={9} />
      <path d="M40 500V200A160 160 0 0 1 360 200V500" fill="none" style={{ stroke: "var(--frame)" }} strokeWidth={16} />
      <rect x={18} y={496} width={364} height={18} rx={3} style={{ fill: "var(--frame)" }} />

      {/* The dove, drawn from the same paths as the logo */}
      <g className="dove-float">
        <svg x={52} y={60} width={300} height={256} viewBox={LOGO_VIEWBOX}>
          <path d={DOVE_BODY} style={{ fill: "var(--dove)" }} />
          <path d={DOVE_INK} fill="#b0891a" fillRule="evenodd" />
          <Seal />
        </svg>
      </g>
    </svg>
  );
}

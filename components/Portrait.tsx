// Illustration of a writing desk by an arched window: a journal, tea and a sealed letter.
// Used on the home page and the About page until there is a real photo.

export default function Portrait() {
  return (
    <svg viewBox="0 0 400 420" width="100%" role="img" aria-label="Illustration of a desk by a window with an open journal, a cup of tea and a letter">
      <rect width={400} height={420} rx={18} style={{ fill: "var(--band)" }} />
      <path d="M90 300V130A110 110 0 0 1 310 130V300Z" style={{ fill: "var(--sky1)" }} />
      <circle cx={200} cy={240} r={46} style={{ fill: "var(--sun)" }} opacity={0.9} />
      <path d="M90 300V130A110 110 0 0 1 310 130V300" fill="none" style={{ stroke: "var(--frame)" }} strokeWidth={10} />
      <path d="M200 26V300M90 180H310" style={{ stroke: "var(--frame)" }} strokeWidth={6} />
      <rect x={30} y={300} width={340} height={16} rx={3} fill="#c9a227" />
      <rect x={40} y={316} width={320} height={104} style={{ fill: "var(--frame)" }} opacity={0.9} />
      <path d="M110 296c0-12 40-16 80-6c40-10 80-6 80 6v-2c-40-8-60-4-80 4c-20-8-40-12-80-4z" fill="#fffbf3" />
      <path d="M190 290v8" stroke="#c9a227" />
      <path d="M120 286h50M120 278h46M210 278h46M210 286h40" stroke="#b5a68c" strokeWidth={2} />
      <rect x={290} y={266} width={34} height={32} rx={4} fill="#7a1e2c" />
      <path d="M324 274c10 0 10 16 0 16" fill="none" stroke="#7a1e2c" strokeWidth={4} />
      <path d="M300 250c4 6 0 10 4 16M312 248c4 6 0 10 4 16" stroke="#c9a227" strokeWidth={2} fill="none" opacity={0.7} />
      <g transform="translate(60 268) rotate(-10)">
        <rect width={44} height={30} rx={2} fill="#fffbf3" stroke="#c9a227" strokeWidth={2} />
        <path d="M0 2l22 16 22-16" fill="none" stroke="#c9a227" strokeWidth={2} />
        <circle cx={22} cy={18} r={5} fill="#7a1e2c" />
      </g>
    </svg>
  );
}

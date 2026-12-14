import type { Book, Feeling } from "@/lib/data";

// Draws a book cover as SVG from the book's data: colour scheme, feeling motif and title.
// No image files needed. When your sister uploads real cover art (Stage 6),
// pages can show the image instead and fall back to this drawing.

const TONES = {
  k: { bg: "#1b1712", line: "#c9a227", text: "#f3ecdd" },
  w: { bg: "#6e1a27", line: "#e2c062", text: "#f6e9d6" },
  i: { bg: "#f3ead6", line: "#8a6a10", text: "#221c15" },
  d: { bg: "#efd9a6", line: "#6e1a27", text: "#221c15" },
};

/** Splits the title into lines of about 12 characters, at most 4 lines. */
function wrapTitle(title: string) {
  const lines: string[] = [];
  let current = "";
  for (const word of title.split(/\s+/)) {
    if (current && (current + " " + word).length > 12) {
      lines.push(current);
      current = word;
    } else {
      current = (current + " " + word).trim();
    }
  }
  lines.push(current);
  return lines.slice(0, 4);
}

/** A point on a circle: used to draw rays. */
const onCircle = (cx: number, cy: number, r: number, angle: number) => ({
  x: +(cx + Math.cos(angle) * r).toFixed(1),
  y: +(cy + Math.sin(angle) * r).toFixed(1),
});

function Motif({ feel, c }: { feel: Feeling; c: string }) {
  switch (feel) {
    case "Grief": // rain over a small sun
      return (
        <g fill="none" stroke={c} strokeWidth={1.8} strokeLinecap="round">
          <path d="M72 120a28 28 0 0 1 56 0" />
          <path d="M64 120h72" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${74 + i * 13} ${72 + (i % 2) * 8}l-4 12`} />
          ))}
        </g>
      );
    case "Loneliness": // a single candle
      return (
        <>
          <g fill={c}>
            <rect x={93} y={98} width={14} height={38} rx={2} />
            <path d="M100 70c7 9 7 16 0 22c-7-6-7-13 0-22z" />
          </g>
          <circle cx={100} cy={86} r={22} fill="none" stroke={c} strokeWidth={0.8} opacity={0.6} />
        </>
      );
    case "Anxiety": // calm waves
      return (
        <>
          <g fill="none" stroke={c} strokeWidth={1.8} strokeLinecap="round">
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M62 ${96 + i * 14}c10-8 19 8 29 0s19 8 29 0s19 8 18 0`} />
            ))}
          </g>
          <circle cx={100} cy={76} r={6} fill={c} />
        </>
      );
    case "Hope": // sunrise
      return (
        <g stroke={c} strokeWidth={1.8} strokeLinecap="round" fill="none">
          <path d="M62 132h76" />
          <path d="M76 132a24 24 0 0 1 48 0" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const angle = Math.PI + ((i + 1) * Math.PI) / 8;
            const a = onCircle(100, 132, 30, angle);
            const b = onCircle(100, 132, 42, angle);
            return <path key={i} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} />;
          })}
        </g>
      );
    case "Forgiveness": // olive branch
      return (
        <g fill="none" stroke={c} strokeWidth={1.8} strokeLinecap="round">
          <path d="M70 138C90 118 110 96 132 74" />
          {[
            [84, 124, -1],
            [96, 112, 1],
            [106, 100, -1],
            [118, 88, 1],
          ].map(([x, y, s], i) => (
            <path key={i} d={`M${x} ${y}c${s * -14} -2 ${s * -18} -12 ${s * -16} -20c${s * 10} 2 ${s * 16} 10 ${s * 16} 20z`} fill={c} opacity={0.85} />
          ))}
        </g>
      );
    default: // Faith and doubt: a cross with light around it
      return (
        <>
          <g stroke={c} strokeWidth={1.6} strokeLinecap="round">
            {Array.from({ length: 12 }, (_, i) => {
              const angle = (i * Math.PI) / 6;
              const a = onCircle(100, 104, 30, angle);
              const b = onCircle(100, 104, 40, angle);
              return <path key={i} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} />;
            })}
          </g>
          <g fill={c}>
            <rect x={97} y={78} width={6} height={52} rx={1} />
            <rect x={84} y={92} width={32} height={6} rx={1} />
          </g>
        </>
      );
  }
}

export default function BookCover({ book, author }: { book: Book; author: string }) {
  const t = TONES[book.tone];
  const lines = wrapTitle(book.title);
  const fontSize = lines.length > 3 ? 19 : lines.length > 2 ? 22 : 26;
  const ruleY = 190 + lines.length * (fontSize + 3);

  return (
    <svg className="cover" viewBox="0 0 200 300" role="img" aria-label={`Cover of ${book.title}`}>
      <rect width={200} height={300} fill={t.bg} />
      <rect width={7} height={300} fill="#000" opacity={0.15} />
      <rect x={13} y={13} width={174} height={274} fill="none" stroke={t.line} strokeWidth={1.2} />
      <rect x={18} y={18} width={164} height={264} fill="none" stroke={t.line} strokeWidth={0.5} opacity={0.6} />
      {book.type === "Article" && (
        <text x={100} y={44} textAnchor="middle" fontFamily="DM Sans Variable, sans-serif" fontSize={10} fill={t.line}>
          Article
        </text>
      )}
      <Motif feel={book.feel} c={t.line} />
      {lines.map((line, i) => (
        <text key={i} x={100} y={186 + i * (fontSize + 3)} textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontWeight={600} fontSize={fontSize} fill={t.text}>
          {line}
        </text>
      ))}
      <line x1={84} x2={116} y1={ruleY} y2={ruleY} stroke={t.line} />
      <text x={100} y={268} textAnchor="middle" fontFamily="DM Sans Variable, sans-serif" fontSize={10} fill={t.line}>
        {author}
      </text>
    </svg>
  );
}

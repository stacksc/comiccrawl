/** A comic-book starburst in SVG: spiked yellow burst, red core, halftone dots and a POW! that wobbles slowly. */
export function Burst({ className = "" }: { className?: string }) {
  const pts = Array.from({ length: 32 }, (_, i) => {
    const r = i % 2 ? 62 : 96, a = (Math.PI * 2 * i) / 32 - Math.PI / 2;
    return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  const dots = Array.from({ length: 49 }, (_, k) => ({ x: 52 + (k % 7) * 16 + (Math.floor(k / 7) % 2) * 8, y: 52 + Math.floor(k / 7) * 16 })).filter((d) => Math.hypot(d.x - 100, d.y - 100) < 56);
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden focusable="false">
      <polygon points={pts} fill="#fbbf24" stroke="#78350f" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="100" cy="100" r="56" fill="#ef4444" stroke="#7f1d1d" strokeWidth="3" />
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="2.4" fill="#7f1d1d" opacity=".35" />)}
      <text x="100" y="112" textAnchor="middle" fontSize="38" fontWeight="900" fontStyle="italic" fill="#fff7c2" stroke="#7f1d1d" strokeWidth="2.5" paintOrder="stroke" style={{ fontFamily: "Impact, 'Arial Black', sans-serif" }}>POW!</text>
    </svg>
  );
}

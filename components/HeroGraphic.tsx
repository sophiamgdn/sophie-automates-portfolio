import { TOOLS } from '@/lib/tools';
const NODES = ['gmail', 'sheets', 'asana', 'make', 'zapier', 'drive', 'xero', 'gemini'];

export default function HeroGraphic() {
  const cx = 260, cy = 260, R = 188;
  const pos = (i: number) => { const a = ((i * 360) / NODES.length - 90) * (Math.PI / 180); return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
  return (
    <div className="hero-graphic">
      <svg viewBox="0 0 520 520" role="img" aria-label="Diagram of connected tools: Gmail, Google Sheets, Asana, Make.com, Zapier, Google Drive, Xero and Gemini AI, all linked through one workflow">
        <g fill="none">
          <circle className="hg-ring" cx={cx} cy={cy} r={R} />
          <circle className="hg-ring hg-ring-slow" cx={cx} cy={cy} r={R + 52} />
          <circle className="hg-ring" cx={cx} cy={cy} r={116} />
        </g>
        {NODES.map((n, i) => { const [x, y] = pos(i); return <line key={n} className="hg-line" x1={cx} y1={cy} x2={x} y2={y} style={{ animationDelay: `${i * 0.18}s` }} />; })}
        <circle className="hg-hub-pulse" cx={cx} cy={cy} r={58} />
        <circle className="hg-hub" cx={cx} cy={cy} r={56} />
        <text x={cx} y={cy - 2} textAnchor="middle" className="hg-hub-text">One</text>
        <text x={cx} y={cy + 18} textAnchor="middle" className="hg-hub-text">workflow</text>
        {NODES.map((n, i) => {
          const [x, y] = pos(i); const t = TOOLS[n];
          return (
            <g key={n} className="hg-node" transform={`translate(${x} ${y})`} style={{ animationDelay: `${i * 0.6}s` }}>
              <rect x={-32} y={-32} width={64} height={64} rx={20} />
              <g transform="translate(-15 -15) scale(1.25)"><path d={t.path} fill={`#${t.hex}`} /></g>
            </g>);
        })}
      </svg>
    </div>
  );
}

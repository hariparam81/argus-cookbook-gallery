import { chain } from '../data/team';

// The work loop as a small SVG: the seven roles that move work, in order, around a ring;
// Mentor watching from outside; the Human (principal) at the centre as the overall authority.
// Pure markup, no script: it renders in the static export and reads to screen readers
// through its title and description.
const W = 520, C = W / 2, R = 170;

const roles = {
  Janus: 'plans', Mercury: 'researches', Minerva: 'specifies', Vulcan: 'builds',
  Veritas: 'checks', Saga: 'writes', Atlas: 'releases',
};

export default function TeamLoop() {
  const n = chain.length;
  const pts = chain.map((name, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { name, x: C + R * Math.cos(a), y: C + R * Math.sin(a), a };
  });
  // Arc segments between neighbours, trimmed so they stop short of the nodes.
  const arcs = pts.map((p, i) => {
    const a0 = p.a + 0.2, a1 = pts[(i + 1) % n].a + (i === n - 1 ? 2 * Math.PI : 0) - 0.2;
    const x0 = C + R * Math.cos(a0), y0 = C + R * Math.sin(a0);
    const x1 = C + R * Math.cos(a1), y1 = C + R * Math.sin(a1);
    return `M${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
  });
  const desc = `A loop of seven AI roles: ${chain.map((c) => `${c} ${roles[c]}`).join(', ')}, then back to Janus. Each piece of work is checked by a different role from the one that wrote it. Mentor watches every role from outside the loop. At the centre is the Human (principal), the overall authority.`;
  return (
    <figure className="loop">
      <svg viewBox={`0 0 ${W} ${W}`} role="img" aria-labelledby="loop-title loop-desc">
        <title id="loop-title">How work moves at Collegium Machina Labs</title>
        <desc id="loop-desc">{desc}</desc>
        <defs>
          <marker id="loop-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--copper)" />
          </marker>
        </defs>
        <circle cx={C} cy={C} r={R + 62} fill="none" stroke="var(--border)" strokeDasharray="3 7" />
        <text x={C} y={C - R - 70} textAnchor="middle" className="loop-orbit">Mentor watches every role</text>
        {arcs.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="var(--copper)" strokeWidth="2" markerEnd="url(#loop-arrow)" opacity="0.85" />
        ))}
        <circle cx={C} cy={C} r="78" fill="var(--copper-dim)" stroke="var(--copper)" />
        <text x={C} y={C - 14} textAnchor="middle" className="loop-human">Human</text>
        <text x={C} y={C + 6} textAnchor="middle" className="loop-sub">(principal)</text>
        <text x={C} y={C + 30} textAnchor="middle" className="loop-sub">overall authority</text>
        {pts.map((p) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r="38" fill="var(--surface-2)" stroke="var(--border)" />
            <text x={p.x} y={p.y - 2} textAnchor="middle" className="loop-name">{p.name}</text>
            <text x={p.x} y={p.y + 14} textAnchor="middle" className="loop-role">{roles[p.name]}</text>
          </g>
        ))}
      </svg>
      <figcaption className="tiny">Author is never checker: each step is reviewed by a different role, from a different vendor where one is available.</figcaption>
    </figure>
  );
}

// Deterministic node-link "quantum signature". Same seed -> same graph, tinted
// by hue along the locked cyan/violet spectrum. Used as abstract card visuals.

function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export default function Lattice({ seed = 1, hue = 196, nodes = 16, className = '' }) {
  const rng = mulberry32((seed * 2654435761) >>> 0)
  const pts = Array.from({ length: nodes }, () => ({
    x: 4 + rng() * 92,
    y: 4 + rng() * 92,
    r: 0.5 + rng() * 1.9,
  }))

  const edges = []
  const MAX = 32
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
      if (d < MAX) edges.push([i, j, d])
    }
  }

  const gid = `lat-${seed}`

  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${gid}-glow`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor={`hsla(${hue}, 95%, 60%, 0.32)`} />
          <stop offset="55%" stopColor={`hsla(${hue + 30}, 90%, 55%, 0.1)`} />
          <stop offset="100%" stopColor="hsla(0,0%,0%,0)" />
        </radialGradient>
      </defs>

      <rect width="100" height="100" fill={`${`url(#${gid}-glow)`}`} />

      <g stroke={`hsl(${hue}, 95%, 70%)`} strokeWidth="0.28">
        {edges.map(([i, j, d], k) => (
          <line
            key={k}
            x1={pts[i].x}
            y1={pts[i].y}
            x2={pts[j].x}
            y2={pts[j].y}
            opacity={(1 - d / MAX) * 0.4}
          />
        ))}
      </g>

      <g>
        {pts.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill={`hsl(${hue + (i % 5) * 14}, 100%, 74%)`}
            opacity={0.85}
          />
        ))}
      </g>
    </svg>
  )
}

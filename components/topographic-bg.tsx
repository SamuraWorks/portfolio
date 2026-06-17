/**
 * Decorative topographic contour texture (not a cartographic boundary map).
 * Ultra-subtle, used as a faint geographic-feeling backdrop.
 */
export function TopographicBg({ className = "" }: { className?: string }) {
  // Concentric contour rings to evoke elevation lines.
  const rings = Array.from({ length: 9 }, (_, i) => 40 + i * 46)
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        className="absolute left-1/2 top-1/2 h-[160%] w-[160%] -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 800 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g
          stroke="var(--amber)"
          strokeWidth="1"
          fill="none"
          style={{ opacity: 0.05 }}
        >
          {rings.map((r, i) => (
            <path
              key={i}
              d={contour(400, 380, r, i)}
              strokeLinejoin="round"
            />
          ))}
        </g>
      </svg>
    </div>
  )
}

// Build an irregular closed contour ring around a center using sine perturbation.
function contour(cx: number, cy: number, radius: number, seed: number): string {
  const points = 24
  let d = ""
  for (let i = 0; i <= points; i++) {
    const angle = (i / points) * Math.PI * 2
    const wobble =
      Math.sin(angle * 3 + seed) * (radius * 0.06) +
      Math.cos(angle * 5 + seed * 1.3) * (radius * 0.04)
    const r = radius + wobble
    const x = cx + Math.cos(angle) * r
    const y = cy + Math.sin(angle) * r * 0.92
    d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return d + " Z"
}

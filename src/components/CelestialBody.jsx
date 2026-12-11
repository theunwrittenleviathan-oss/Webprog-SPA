// Danly Dela Cruz, danlydelacruz@gmail.com
// Sun in light mode, moon in dark mode. Pure CSS/SVG, no libraries.
const rays = Array.from({ length: 12 }, (_, i) => i * 30)
const craters = [
  { id: 'a', cx: 84, cy: 88, r: 9 },
  { id: 'b', cx: 116, cy: 112, r: 12 },
  { id: 'c', cx: 104, cy: 76, r: 5 },
]
const size = 'h-44 w-44 sm:h-72 sm:w-72 lg:h-96 lg:w-96'

export default function CelestialBody() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-2 top-1/2 -z-10 -translate-y-1/2 opacity-50 sm:right-10 sm:opacity-100">
      <svg viewBox="0 0 200 200" className={`${size} dark:hidden`}>
        <defs>
          <radialGradient id="sunGlow">
            <stop offset="0" stopColor="#fde68a" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="98" fill="url(#sunGlow)" />
        <g
          className="animate-spin-slow motion-reduce:animate-none"
          style={{ transformOrigin: '100px 100px' }}
          stroke="#f59e0b"
          strokeWidth="5"
          strokeLinecap="round"
        >
          {rays.map((a) => (
            <line key={a} x1="100" y1="30" x2="100" y2="16" transform={`rotate(${a} 100 100)`} />
          ))}
        </g>
        <circle cx="100" cy="100" r="40" fill="#fbbf24" />
      </svg>

      <svg viewBox="0 0 200 200" className={`hidden ${size} dark:block`}>
        <defs>
          <radialGradient id="moonGlow">
            <stop offset="0" stopColor="#67e8f9" stopOpacity="0.35" />
            <stop offset="1" stopColor="#67e8f9" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="98" fill="url(#moonGlow)" />
        <circle cx="100" cy="100" r="46" fill="#e2e8f0" />
        {craters.map(({ id, ...c }) => (
          <circle key={id} {...c} fill="#cbd5e1" />
        ))}
      </svg>
    </div>
  )
}

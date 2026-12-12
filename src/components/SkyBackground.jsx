// Danly Dela Cruz, danlydelacruz@gmail.com
import Starfield from './Starfield'
import CelestialBody from './CelestialBody'

const clouds = [
  { id: 'c1', top: '14%', width: 'w-40', duration: '70s', delay: '-10s' },
  { id: 'c2', top: '34%', width: 'w-56', duration: '95s', delay: '-55s' },
  { id: 'c3', top: '62%', width: 'w-32', duration: '80s', delay: '-30s' },
]

function Cloud({ top, width, duration, delay }) {
  return (
    <div
      className={`absolute left-0 ${width} animate-drift motion-reduce:animate-none`}
      style={{ top, animationDuration: duration, animationDelay: delay }}
    >
      <svg viewBox="0 0 120 50" className="w-full fill-white/85">
        <ellipse cx="35" cy="32" rx="30" ry="16" />
        <ellipse cx="65" cy="24" rx="28" ry="20" />
        <ellipse cx="90" cy="34" rx="26" ry="14" />
      </svg>
    </div>
  )
}

export default function SkyBackground({ theme }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-linear-to-b from-sky-400 via-sky-200 to-sky-50 dark:from-[#050914] dark:via-[#0a1428] dark:to-[#0c1a33]"
    >
      <Starfield active={theme === 'dark'} />
      <CelestialBody />
      <div className="dark:hidden">
        {clouds.map(({ id, ...cloud }) => (
          <Cloud key={id} {...cloud} />
        ))}
      </div>
    </div>
  )
}

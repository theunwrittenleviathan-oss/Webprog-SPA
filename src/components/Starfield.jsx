// Danly Dela Cruz, danlydelacruz@gmail.com
import { useEffect, useRef } from 'react'

export default function Starfield({ active }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!active || !canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let stars = []
    let raf = 0
    let w = 0
    let h = 0

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      const count = Math.min(160, Math.floor((w * h) / 9000))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.3,
        speed: Math.random() * 0.12 + 0.02,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const draw = (t = 0) => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#e0f2fe'
      for (const s of stars) {
        s.y += s.speed
        if (s.y > h) s.y = 0
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t / 900 + s.phase)
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onResize = () => {
      resize()
      if (reduce) draw()
    }

    resize()
    draw()
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [active])

  return (
    <canvas
      ref={ref}
      className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${active ? 'opacity-100' : 'opacity-0'}`}
    />
  )
}

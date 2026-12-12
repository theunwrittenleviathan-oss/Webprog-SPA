// Danly Dela Cruz, danlydelacruz@gmail.com
import { useEffect, useState } from 'react'
import CelestialBody from './CelestialBody'
import { profile, skills } from '../data/site'

function useTypewriter(text, speed = 90) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOut(text)
      return
    }
    let i = 0
    const id = setInterval(() => {
      i += 1
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])
  return out
}

const ctaBase =
  'rounded-lg px-5 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500'

export default function Hero() {
  const typed = useTypewriter(profile.role)
  const [photoOk, setPhotoOk] = useState(true)

  return (
    <section id="home" className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-6xl flex-col justify-center gap-8 px-5 py-16">
      <CelestialBody />
      <h1 className="mb-10 text-3xl font-extrabold leading-tight sm:mb-20 sm:text-5xl lg:text-6xl">
        Hi, I'm <span className="text-teal-700 dark:text-teal-300">{profile.firstName}</span>
        <br />
        <span className="relative inline-block">
          <span className="invisible">{profile.role}_</span>
          <span className="absolute left-0 top-0">
            {typed}
            <span className="animate-blink motion-reduce:animate-none">_</span>
          </span>
        </span>
      </h1>

      <div className="flex items-center gap-4">
        {photoOk ? (
          <img
            src={`${import.meta.env.BASE_URL}images/profile.jpg`}
            alt={`Portrait of ${profile.name}`}
            onError={() => setPhotoOk(false)}
            className="h-24 w-24 rounded-full border-2 border-teal-600 object-cover dark:border-teal-300"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-teal-600 text-2xl font-extrabold dark:border-teal-300"
          >
            DD
          </div>
        )}
        <p className="text-xl font-semibold">{profile.name}</p>
      </div>

      <ul className="flex flex-wrap gap-3" aria-label="Skills">
        {skills.map(({ name, Icon }) => (
          <li
            key={name}
            title={name}
            className="flex h-14 w-14 items-center justify-center rounded-xl border border-slate-900/15 bg-white/50 text-2xl dark:border-white/15 dark:bg-white/5"
          >
            <Icon aria-hidden="true" />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <a href="#projects" className={`${ctaBase} bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-300 dark:text-[#050914] dark:hover:bg-teal-200`}>
          View Projects
        </a>
        <a href="#contact" className={`${ctaBase} border border-slate-900/30 hover:bg-black/5 dark:border-white/30 dark:hover:bg-white/10`}>
          Contact Me
        </a>
      </div>
    </section>
  )
}

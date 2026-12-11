// Danly Dela Cruz, danlydelacruz@gmail.com
import { useState } from 'react'
import Section from './Section'
import { hobbies } from '../data/site'

export default function Hobbies() {
  const middle = (hobbies.length - 1) / 2
  const [active, setActive] = useState(Math.floor(hobbies.length / 2))

  return (
    <Section id="hobbies" title="Hobbies">
      <ul className="relative mx-auto h-80 w-full max-w-xl sm:h-[22rem]">
        {hobbies.map(({ id, title, description, image, alt }, i) => {
          const isActive = i === active
          return (
            <li
              key={id}
              className="hobby-card absolute left-1/2 top-4 w-56 sm:w-64"
              data-active={isActive}
              style={{ '--slot': i - middle, zIndex: isActive ? 30 : 20 - Math.abs(i - middle) }}
            >
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="block w-full overflow-hidden rounded-2xl border-4 border-white bg-[#0f1c36] text-left shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
              >
                <img
                  src={`${import.meta.env.BASE_URL}${image}`}
                  alt={alt}
                  loading="lazy"
                  className="block aspect-[640/529] w-full bg-white object-cover"
                />
                <span className="block p-4">
                  <span className="block text-lg font-extrabold text-white">{title}</span>
                  {description && <span className="mt-1 block text-xs text-slate-300">{description}</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

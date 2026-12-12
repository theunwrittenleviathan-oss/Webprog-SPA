// Danly Dela Cruz, danlydelacruz@gmail.com
import { useState } from 'react'
import Section from './Section'
import { hobbies } from '../data/site'

export default function Hobbies() {
  const middle = (hobbies.length - 1) / 2
  const [active, setActive] = useState(Math.floor(hobbies.length / 2))

  return (
    <Section id="hobbies" title="Hobbies">
      <ul className="relative mx-auto h-[19rem] w-full max-w-xl sm:h-[25rem]">
        {hobbies.map(({ id, title, description, image, alt }, i) => {
          const isActive = i === active
          return (
            <li
              key={id}
              className="hobby-card absolute left-1/2 top-6 w-40 sm:w-[13.75rem]"
              data-active={isActive}
              style={{ '--slot': i - middle, zIndex: isActive ? 30 : 20 - Math.abs(i - middle) }}
            >
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="flex aspect-[2/3] w-full flex-col overflow-hidden rounded-[20px] border-4 border-white bg-linear-to-br from-[#1a1a2e] to-[#16213e] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 sm:aspect-[11/15]"
              >
                <span className="flex h-[54%] shrink-0 items-center justify-center bg-[#10101a] p-2">
                  <img
                    src={`${import.meta.env.BASE_URL}${image}`}
                    alt={alt}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="flex flex-1 flex-col justify-center p-4">
                  <span className="text-base font-bold text-white sm:text-xl">{title}</span>
                  {description && (
                    <span className="mt-1 text-xs leading-snug text-slate-300">{description}</span>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

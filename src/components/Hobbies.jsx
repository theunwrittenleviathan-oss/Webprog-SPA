// Danly Dela Cruz, danlydelacruz@gmail.com
import { useCallback, useRef, useState } from 'react'
import Section from './Section'
import DetailsModal from './DetailsModal'
import { hobbies } from '../data/site'

export default function Hobbies() {
  const middle = (hobbies.length - 1) / 2
  const [active, setActive] = useState(Math.floor(hobbies.length / 2))
  const [selected, setSelected] = useState(null)
  const opener = useRef(null)

  const openDetails = (hobby) => {
    opener.current = document.activeElement
    setSelected(hobby)
  }
  const closeDetails = useCallback(() => {
    setSelected(null)
    opener.current?.focus()
  }, [])

  return (
    <Section id="hobbies" title="Hobbies">
      <ul className="relative mx-auto h-[27rem] w-full max-w-4xl sm:h-[29rem]">
        {hobbies.map((hobby, i) => {
          const { id, title, description, image, alt } = hobby
          const isActive = i === active
          return (
            <li
              key={id}
              className="hobby-card absolute left-1/2 top-6 w-56 sm:w-[17rem]"
              data-active={isActive}
              style={{ '--slot': i - middle, zIndex: isActive ? 30 : 20 - Math.abs(i - middle) }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <article
                className={`flex h-[21rem] w-full flex-col overflow-hidden rounded-[20px] border-4 bg-linear-to-br from-[#1a1a2e] to-[#16213e] text-left sm:h-[23rem] ${
                  isActive ? 'border-teal-300' : 'border-white'
                }`}
              >
                <div className="flex h-48 shrink-0 items-center justify-center bg-[#10101a] p-2 sm:h-56">
                  <img
                    src={`${import.meta.env.BASE_URL}${image}`}
                    alt={alt}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex min-h-0 flex-1 flex-col p-3 sm:p-4">
                  <h3 className="text-base font-bold text-white sm:text-xl">{title}</h3>
                  {description && (
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-300 sm:text-xs">
                      {description}
                    </p>
                  )}
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => openDetails(hobby)}
                    className="mt-auto self-start text-xs font-semibold text-teal-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                  >
                    Read more
                  </button>
                </div>
              </article>
            </li>
          )
        })}
      </ul>

      {selected && (
        <DetailsModal
          title={selected.title}
          eyebrow="Hobby"
          image={selected.image}
          alt={selected.alt}
          onClose={closeDetails}
        >
          {selected.description && (
            <p className="text-sm leading-relaxed text-slate-200">{selected.description}</p>
          )}
        </DetailsModal>
      )}
    </Section>
  )
}

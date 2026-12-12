// Danly Dela Cruz, danlydelacruz@gmail.com
import { useEffect, useRef } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink, FiX } from 'react-icons/fi'

const linkClass =
  'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const { title, category, course, details, tags, image, alt, github, live } = project

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-y-auto rounded-2xl border-4 border-white bg-linear-to-br from-[#1a1a2e] to-[#16213e] text-white shadow-2xl md:flex-row"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-3 top-3 z-10 rounded-full bg-black/50 p-2 text-lg hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-teal-300"
        >
          <FiX />
        </button>
        <img
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={alt}
          className="max-h-72 w-full shrink-0 bg-[#10101a] object-contain md:max-h-none md:w-2/5"
        />
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-teal-300">
              {category} · {course}
            </p>
            <h3 id="project-modal-title" className="mt-1 text-2xl font-extrabold">
              {title}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-slate-200">{details}</p>
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-teal-300/50 px-3 py-1 text-xs text-teal-200">
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3">
            <a href={github} target="_blank" rel="noopener noreferrer" className={`${linkClass} bg-teal-300 text-[#050914] hover:bg-teal-200`}>
              <FaGithub aria-hidden="true" /> View on GitHub
            </a>
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className={`${linkClass} border border-white/40 hover:bg-white/10`}>
                <FiExternalLink aria-hidden="true" /> Live site
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

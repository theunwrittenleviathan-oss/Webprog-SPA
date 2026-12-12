// Danly Dela Cruz, danlydelacruz@gmail.com
import { FaGithub } from 'react-icons/fa'

export default function ProjectCard({ project, slot, isActive, onActivate, onOpen }) {
  const { title, description, tags, image, alt, github } = project

  return (
    <li
      className="project-card absolute left-1/2 top-6 w-56 sm:w-[17rem]"
      data-active={isActive}
      style={{ '--slot': slot, zIndex: isActive ? 30 : 20 - Math.round(Math.abs(slot)) }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
    >
      <article
        className={`flex h-[21rem] flex-col overflow-hidden rounded-[20px] border-4 bg-linear-to-br from-[#1a1a2e] to-[#16213e] text-white sm:h-[23rem] ${
          isActive ? 'border-teal-300' : 'border-white'
        }`}
      >
        <img
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={alt}
          loading="lazy"
          className="h-36 w-full shrink-0 bg-[#10101a] object-cover object-top sm:h-40"
        />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="text-lg font-bold">{title}</h3>
          <p className="line-clamp-3 text-xs leading-snug text-slate-300">{description}</p>
          <ul className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full bg-teal-300/15 px-2 py-0.5 text-[10px] text-teal-200">
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="text-sm font-semibold text-teal-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              Details
            </button>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} on GitHub`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-lg hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-teal-300"
            >
              <FaGithub aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </li>
  )
}

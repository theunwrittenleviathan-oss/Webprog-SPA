// Danly Dela Cruz, danlydelacruz@gmail.com
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'
import DetailsModal from './DetailsModal'

const linkClass =
  'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300'

export default function ProjectModal({ project, onClose }) {
  const { title, category, course, details, tags, image, alt, github, live } = project

  return (
    <DetailsModal title={title} eyebrow={`${category} · ${course}`} image={image} alt={alt} onClose={onClose}>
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
    </DetailsModal>
  )
}

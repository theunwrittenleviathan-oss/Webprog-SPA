// Danly Dela Cruz, danlydelacruz@gmail.com
import { useCallback, useMemo, useRef, useState } from 'react'
import Section from './Section'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { projects } from '../data/site'

const categories = ['All', ...new Set(projects.map(({ category }) => category))]

export default function Projects() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [activeId, setActiveId] = useState(null)
  const [selected, setSelected] = useState(null)
  const opener = useRef(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || [p.title, p.description, p.course, ...p.tags].join(' ').toLowerCase().includes(q)),
    )
  }, [query, category])

  const openDetails = (project) => {
    opener.current = document.activeElement
    setSelected(project)
  }
  const closeDetails = useCallback(() => {
    setSelected(null)
    opener.current?.focus()
  }, [])

  const count = filtered.length
  const middle = (count - 1) / 2
  const found = filtered.findIndex(({ id }) => id === activeId)
  const activeIndex = found === -1 ? Math.floor(count / 2) : found
  // Spread the fan so it always fits: tighter steps when more cards are shown
  const stepMobile = count > 1 ? Math.min(3.5, 8 / (count - 1)) : 0
  const stepDesktop = count > 1 ? Math.min(11, 38 / (count - 1)) : 0

  return (
    <Section id="projects" title="Projects">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-1.5 text-sm ${
                c === category
                  ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-300 dark:bg-teal-300 dark:text-[#050914]'
                  : 'border-slate-900/30 hover:bg-black/5 dark:border-white/30 dark:hover:bg-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="block">
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-lg border border-slate-900/30 bg-white/60 px-3 py-2 text-sm placeholder:text-slate-500 sm:w-64 dark:border-white/30 dark:bg-white/5 dark:placeholder:text-slate-400"
          />
        </label>
      </div>
      <p className="sr-only" aria-live="polite">
        {count} {count === 1 ? 'project' : 'projects'} shown
      </p>

      {count === 0 ? (
        <p className="py-10 text-center opacity-80">No projects match your search.</p>
      ) : (
        <ul
          className="relative mx-auto h-[27rem] w-full max-w-4xl sm:h-[29rem]"
          style={{ '--step-m': `${stepMobile}rem`, '--step-d': `${stepDesktop}rem` }}
        >
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              slot={i - middle}
              isActive={i === activeIndex}
              onActivate={() => setActiveId(project.id)}
              onOpen={openDetails}
            />
          ))}
        </ul>
      )}

      {selected && <ProjectModal project={selected} onClose={closeDetails} />}
    </Section>
  )
}

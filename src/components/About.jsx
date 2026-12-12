// Danly Dela Cruz, danlydelacruz@gmail.com
import Section from './Section'
import { about, profile, skills } from '../data/site'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="flex flex-col gap-10 md:flex-row md:items-start">
        <img
          src={`${import.meta.env.BASE_URL}images/profile.jpg`}
          alt={`Portrait of ${profile.name}`}
          className="h-56 w-56 shrink-0 rounded-2xl border-2 border-teal-600 object-cover dark:border-teal-300"
        />
        <div className="flex flex-col gap-8">
          <p className="max-w-prose leading-relaxed">{about}</p>
          <div>
            <h3 className="mb-4 text-xl font-bold">Skills</h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {skills.map(({ name, Icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-3 rounded-xl border border-slate-900/15 bg-white/60 px-4 py-3 text-sm dark:border-white/15 dark:bg-white/5"
                >
                  <Icon aria-hidden="true" className="shrink-0 text-xl" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}

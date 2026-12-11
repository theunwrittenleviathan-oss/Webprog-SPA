// Danly Dela Cruz, danlydelacruz@gmail.com
import Section from './Section'
import { contactLinks } from '../data/site'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <ul className="flex flex-col gap-3 sm:max-w-md">
        {contactLinks.map(({ id, label, text, href, Icon }) => (
          <li key={id}>
            <a
              href={href}
              {...(id !== 'email' && { target: '_blank', rel: 'noopener noreferrer' })}
              className="flex items-center gap-4 rounded-xl border border-slate-900/15 bg-white/60 px-5 py-4 hover:border-teal-600 dark:border-white/15 dark:bg-white/5 dark:hover:border-teal-300"
            >
              <Icon aria-hidden="true" className="shrink-0 text-2xl" />
              <span className="min-w-0">
                <span className="block font-semibold">{label}</span>
                <span className="block truncate text-sm opacity-75">{text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

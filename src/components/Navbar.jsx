// Danly Dela Cruz, danlydelacruz@gmail.com
import { useState } from 'react'
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import { navLinks } from '../data/site'

const linkClass = 'text-sm hover:text-teal-700 dark:hover:text-teal-300'
const iconBtn =
  'rounded-full p-2 text-lg hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-teal-500 dark:hover:bg-white/10'

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const isDark = theme === 'dark'

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-white/50 backdrop-blur dark:border-white/10 dark:bg-[#050914]/60">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5" aria-label="Main">
        <a href="#home" className="font-extrabold text-teal-700 dark:text-teal-300">
          &lt;DD /&gt;
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={linkClass}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={iconBtn}
          >
            {isDark ? <FiSun /> : <FiMoon />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className={`${iconBtn} md:hidden`}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="flex flex-col gap-1 border-t border-slate-900/10 px-5 py-3 md:hidden dark:border-white/10">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className={`${linkClass} block py-2`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

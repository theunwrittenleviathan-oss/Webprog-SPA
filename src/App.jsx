// Danly Dela Cruz, danlydelacruz@gmail.com
import useTheme from './hooks/useTheme'
import SkyBackground from './components/SkyBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section from './components/Section'
import { navLinks } from './data/site'

export default function App() {
  const { theme, toggle } = useTheme()
  return (
    <div className="relative isolate min-h-screen font-mono text-slate-900 dark:text-slate-100">
      <SkyBackground theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        {/* Empty shells for now; filled in the next stages */}
        {navLinks
          .filter(({ id }) => id !== 'home')
          .map(({ id, label }) => (
            <Section key={id} id={id} title={label} />
          ))}
      </main>
    </div>
  )
}

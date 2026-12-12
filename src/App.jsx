// Danly Dela Cruz, danlydelacruz@gmail.com
import useTheme from './hooks/useTheme'
import SkyBackground from './components/SkyBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Hobbies from './components/Hobbies'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Section from './components/Section'
import { navLinks } from './data/site'

// Sections still waiting for their entries (empty shells)
const pending = ['timeline']

export default function App() {
  const { theme, toggle } = useTheme()
  return (
    <div className="relative isolate min-h-screen font-mono text-slate-900 dark:text-slate-100">
      <SkyBackground theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <About />
        <Projects />
        {navLinks
          .filter(({ id }) => pending.includes(id))
          .map(({ id, label }) => (
            <Section key={id} id={id} title={label} />
          ))}
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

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
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

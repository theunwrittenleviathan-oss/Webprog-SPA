// Danly Dela Cruz, danlydelacruz@gmail.com
import { profile } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-slate-900/10 py-6 text-center text-sm dark:border-white/10">
      <p>
        © {new Date().getFullYear()} {profile.name}.{' '}
        <a href="#home" className="underline hover:text-teal-700 dark:hover:text-teal-300">
          Back to top
        </a>
      </p>
    </footer>
  )
}

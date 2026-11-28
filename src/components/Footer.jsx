import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white/50">
      <div className="page flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name} · Built with React, Tailwind & Framer Motion</p>
        <div className="flex items-center gap-5">
          <a href="legacy/" className="hover:text-ink">Original site</a>
          <a href="#home" className="flex items-center gap-1.5 font-medium text-ink hover:opacity-70">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile'

export const NAV = [
  ['home', 'Home'],
  ['about', 'About'],
  ['journey', 'Journey'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['artifacts', 'Artifacts'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Highlight the section currently in view
  useEffect(() => {
    const els = NAV.map(([id]) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-white/80 shadow-[0_1px_0_rgba(38,36,51,0.06)] backdrop-blur-xl' : 'bg-white/60 backdrop-blur-md'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <nav className="page flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" className="group flex items-baseline gap-2" aria-label={`${profile.name} — home`}>
          <span className="font-display text-[15px] font-light uppercase tracking-[0.28em] text-ink">
            Zainab Akram<span className="font-semibold"> Rao</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative block px-3 py-2 text-[13px] font-medium transition-colors duration-300 ${
                  active === id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {label}
                {active === id && (
                  <motion.span layoutId="nav-dot" className="absolute inset-x-3 -bottom-0.5 h-px bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-black/5 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="page grid grid-cols-2 gap-1 py-4">
              {NAV.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-3 py-3 text-sm font-medium ${active === id ? 'bg-canvas text-ink' : 'text-muted'}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

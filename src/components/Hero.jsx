import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Boxes, Mail } from 'lucide-react'
import Blob from './Blob'
import { profile } from '../data/profile'

const ease = [0.22, 1, 0.36, 1]
const rise = (d) => ({
  initial: { opacity: 0, y: 28, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay: d, ease },
})

function RotatingRole() {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2800)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <span className="relative inline-grid h-[1.3em] overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.55, ease }}
          className="serif-accent whitespace-nowrap text-[var(--accent-strong)]"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero-ambient relative isolate flex min-h-[100svh] items-center overflow-hidden pt-16" aria-labelledby="hero-title">
      {/* Blob: centre-right on desktop, top-right & smaller on mobile */}
      <Blob className="-right-[30%] top-[6%] -z-10 w-[115vw] max-w-none opacity-90 sm:-right-[12%] sm:top-[10%] sm:w-[80vw] lg:left-[40%] lg:right-auto lg:top-1/2 lg:w-[min(50vw,700px)] lg:-translate-y-1/2" />
      {/* Veil keeps text readable over the blob on small screens */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[var(--bg)]/70 via-[var(--bg)]/30 to-transparent lg:from-[var(--bg)]/50" aria-hidden />

      <div className="page relative py-16">
        <div className="max-w-2xl">
          <motion.p {...rise(0.1)} className="font-display text-4xl font-medium text-ink/90 sm:text-5xl">
            {profile.greeting}
          </motion.p>
          <motion.h1 id="hero-title" {...rise(0.22)} className="mt-2 text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            I’m {profile.name}.
          </motion.h1>
          <motion.p {...rise(0.36)} className="mt-6 text-xl font-medium text-ink sm:text-2xl">
            <RotatingRole />
          </motion.p>
          <motion.p {...rise(0.48)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {profile.intro}
          </motion.p>
          <motion.p {...rise(0.58)} className="mt-6 text-sm font-medium text-ink/80">
            {profile.fuel}
          </motion.p>

          <motion.div {...rise(0.7)} className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary group">
              Explore Projects <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#artifacts" className="btn btn-ghost">
              <Boxes size={16} /> Explore Artifacts
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={16} /> Connect With Me
            </a>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted hover:text-ink sm:flex"
      >
        Scroll <ArrowDown size={14} className="animate-bounce" />
      </motion.a>
    </section>
  )
}

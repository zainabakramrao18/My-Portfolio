import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ArtifactCard from './ArtifactCard'
import Reveal from './Reveal'
import { artifacts, ARTIFACT_CATEGORIES } from '../data/artifacts'

export const visibleArtifacts = [
  ...artifacts.filter((a) => !a.hidden && a.featured),
  ...artifacts.filter((a) => !a.hidden && !a.featured),
]

export default function Artifacts({ onOpen }) {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')

  const cats = useMemo(() => ['All', ...ARTIFACT_CATEGORIES.filter((c) => visibleArtifacts.some((a) => a.category === c))], [])
  const query = q.trim().toLowerCase()
  const list = visibleArtifacts.filter(
    (a) =>
      (cat === 'All' || a.category === cat) &&
      (!query || [a.title, a.description, a.category, ...(a.technologies || [])].join(' ').toLowerCase().includes(query)),
  )

  return (
    <section id="artifacts" className="section relative overflow-hidden bg-gradient-to-b from-[#ece7f8] via-[var(--bg)] to-[var(--bg)]" aria-labelledby="artifacts-title">
      {/* soft ambient shapes */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blush/40 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[28rem] w-[28rem] rounded-full bg-sky/50 blur-3xl" aria-hidden />

      <div className="page relative">
        <SectionHeading id="artifacts-title" eyebrow="Artifacts · digital exhibition" title="Don’t just read about it." accent="Try it.">
          Working things you can open and use right here: simulations, calculators, apps and websites I’ve made. Each opens in a viewer — go fullscreen, or pop it out into its own tab.
        </SectionHeading>

        <Reveal className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-4 overflow-x-auto px-4 no-scrollbar">
            <div role="group" aria-label="Filter artifacts by category" className="inline-flex gap-1 rounded-full bg-white/60 p-1.5">
              {cats.map((c) => (
                <button key={c} className="filter-btn whitespace-nowrap" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>
          </div>
          <label className="relative block w-full lg:w-72">
            <span className="sr-only">Search artifacts</span>
            <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search artifacts…"
              className="w-full rounded-full border border-black/5 bg-white/80 py-3 pl-11 pr-10 text-sm outline-none transition focus:border-violet focus:bg-white focus:ring-4 focus:ring-lavender/40"
            />
            {q && (
              <button onClick={() => setQ('')} className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-canvas" aria-label="Clear search"><X size={14} /></button>
            )}
          </label>
        </Reveal>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {list.map((a, i) => <ArtifactCard key={a.id} artifact={a} index={i} onOpen={onOpen} />)}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && (
          <p className="py-16 text-center text-muted">No artifacts match “{q}”. <button className="font-semibold text-ink underline" onClick={() => { setQ(''); setCat('All') }}>Reset filters</button></p>
        )}
      </div>
    </section>
  )
}

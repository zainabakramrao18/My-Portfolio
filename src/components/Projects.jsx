import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import Reveal from './Reveal'
import { projects, PROJECT_CATEGORIES } from '../data/projects'

const visible = projects.filter((p) => !p.hidden)
// Featured first, then the rest in registry order
const ordered = [...visible.filter((p) => p.featured), ...visible.filter((p) => !p.featured)]

export default function Projects({ onOpenArtifact }) {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)

  // Only show filter buttons for categories that actually have projects
  const cats = useMemo(() => ['All', ...PROJECT_CATEGORIES.filter((c) => visible.some((p) => p.category === c))], [])
  const list = cat === 'All' ? ordered : ordered.filter((p) => p.category === cat)

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="page">
        <SectionHeading id="projects-title" eyebrow="Projects" title="Things I’ve built" accent="and am building.">
          From first Python programs to AI agents. Each card shows an honest status — finished, in progress, or still being confirmed.
        </SectionHeading>

        <Reveal className="-mx-4 mb-10 overflow-x-auto px-4 no-scrollbar">
          <div role="group" aria-label="Filter projects by category" className="inline-flex gap-1 rounded-full bg-white/60 p-1.5">
            {cats.map((c) => (
              <button key={c} className="filter-btn whitespace-nowrap" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c}
                <span className="ml-1.5 text-[11px] opacity-60">{c === 'All' ? visible.length : visible.filter((p) => p.category === c).length}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {list.map((p) => <ProjectCard key={p.id} project={p} onOpen={setOpen} />)}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <ProjectModal
            project={open}
            onClose={() => setOpen(null)}
            onOpenArtifact={(id) => { setOpen(null); setTimeout(() => onOpenArtifact(id), 250) }}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

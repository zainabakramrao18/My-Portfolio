import { Mic, Briefcase, Code2, BookOpen, Award, Trophy, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { achievements, certificationsPlaceholder } from '../data/achievements'

const icons = { activity: Mic, experience: Briefcase, learning: BookOpen, certification: Award, competition: Trophy, build: Code2 }
const labels = { activity: 'Activity', experience: 'Experience', learning: 'Learning milestone', certification: 'Certification', competition: 'Competition' }

export default function Achievements() {
  const hasCerts = achievements.some((a) => a.type === 'certification' || a.type === 'competition')
  return (
    <section id="achievements" className="section bg-mist" aria-labelledby="achievements-title">
      <div className="page">
        <SectionHeading id="achievements-title" eyebrow="Achievements & activities" title="Moments that" accent="shaped the work." />
        <div className="grid gap-5 sm:grid-cols-2">
          {achievements.map((a, i) => {
            const I = icons[a.type] || Award
            return (
              <Reveal key={a.title} delay={0.05 * (i % 2)}>
                <motion.article whileHover={{ y: -4 }} className="card flex h-full gap-5 p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-lavender/60 to-sky/70 text-ink"><I size={20} /></span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">{labels[a.type] || a.type}{a.date ? ` · ${a.date}` : ''}</p>
                    <h3 className="mt-1 text-lg font-semibold">{a.title}</h3>
                    <p className="text-sm font-medium text-muted">{a.org}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
                    {a.url && <a href={a.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-ink underline decoration-violet underline-offset-4">View credential</a>}
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
          {!hasCerts && (
            <Reveal>
              <div className="flex h-full items-center gap-5 rounded-[var(--radius)] border-2 border-dashed border-violet/40 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-[var(--accent-strong)]"><Plus size={20} /></span>
                <div>
                  <h3 className="font-semibold">{certificationsPlaceholder.title}</h3>
                  <p className="mt-1 text-sm text-muted">{certificationsPlaceholder.text}</p>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}

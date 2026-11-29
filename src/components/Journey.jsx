import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Briefcase, Lightbulb, Users, Flag, Rocket } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { journey } from '../data/journey'

const icons = { education: GraduationCap, experience: Briefcase, learning: Lightbulb, community: Users, milestone: Flag, project: Rocket }
const labels = { education: 'Education', experience: 'Experience', learning: 'Exploration', community: 'Community', milestone: 'Milestone', project: 'Project' }

export default function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <section id="journey" className="section overflow-hidden" aria-labelledby="journey-title">
      <div className="page">
        <SectionHeading id="journey-title" eyebrow="Journey" title="A path of" accent="curiosity and building.">
          Milestones across technical exploration, projects, industry exposure and community work.
        </SectionHeading>

        <ol ref={ref} className="relative ml-3 sm:ml-0">
          {/* track + animated fill */}
          <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-ink/10 sm:left-1/2" aria-hidden />
          <motion.span style={{ scaleY: progress }} className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-violet via-[#9fc1ea] to-blush sm:left-1/2" aria-hidden />

          {journey.map((item, i) => {
            const I = icons[item.kind] || Flag
            const right = i % 2 === 1
            return (
              <li key={item.title} className="relative mb-10 pl-10 last:mb-0 sm:grid sm:grid-cols-2 sm:gap-16 sm:pl-0">
                <span className="absolute left-0 top-1 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border border-white bg-white text-[var(--accent-strong)] shadow-[0_6px_18px_-8px_rgba(111,88,184,0.6)] sm:left-1/2">
                  <I size={15} />
                </span>
                <motion.div
                  initial={{ opacity: 0, x: right ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`card p-6 ${right ? 'sm:col-start-2' : 'sm:col-start-1 sm:text-right'}`}
                >
                  <p className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${right ? '' : 'sm:justify-end'}`}>
                    {item.date && <span className="font-display text-sm normal-case tracking-normal text-[var(--accent-strong)]">{item.date}</span>}
                    {item.date && <span className="text-ink/20" aria-hidden>·</span>}
                    <span className="text-muted">{labels[item.kind] || item.kind}</span>
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm font-medium text-muted">{item.place}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                </motion.div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

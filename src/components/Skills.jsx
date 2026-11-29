import { motion } from 'framer-motion'
import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skillGroups, softSkills } from '../data/skills'

const tints = ['#efeafb', '#eaf2fc', '#f8eef8', '#ece6f8', '#eef4fb', '#f5eef9']

export default function Skills() {
  return (
    <section id="skills" className="section bg-mist" aria-labelledby="skills-title">
      <div className="page">
        <SectionHeading id="skills-title" eyebrow="Skills" title="What I work with," accent="grouped honestly.">
          Skills grounded in mathematical foundations and the projects on this site. No percentage bars: the work speaks for itself.
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.id} delay={0.06 * (i % 3)}>
              <motion.article whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} className="card group h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl text-[var(--accent-strong)] transition-transform duration-500 group-hover:rotate-6" style={{ background: tints[i % tints.length] }}>
                    <Icon name={g.icon} size={20} />
                  </span>
                  <h3 className="text-lg font-semibold">{g.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li key={s} className="rounded-full border border-black/5 bg-white px-3 py-1.5 text-[13px] font-medium text-ink/80 transition-colors hover:border-violet hover:text-ink">
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Also</span>
          {softSkills.map((s) => <span key={s} className="chip bg-white">{s}</span>)}
        </Reveal>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github, Sparkles, BrainCircuit, BarChart3, Sigma, Code2, Workflow, FlaskConical } from 'lucide-react'
import { asset, coverFor, statusTone } from '../lib/utils'

const catIcon = { 'Web Development': Code2, AI: Sparkles, 'Machine Learning': BrainCircuit, 'Data Science': BarChart3, Mathematics: Sigma, 'Software Development': Code2, Automation: Workflow, Research: FlaskConical }

export default function ProjectCard({ project, onOpen }) {
  const p = project
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="card group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/9] overflow-hidden" style={{ background: coverFor(p.id) }}>
        {p.thumbnail ? (
          <img src={asset(p.thumbnail)} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="relative grid h-full place-items-center">
            {(() => { const I = catIcon[p.category] || Code2; return (
              <>
                <span className="absolute h-36 w-36 rounded-[42%_58%_63%_37%/41%_44%_56%_59%] bg-white/40 blur-sm transition-all duration-1000 group-hover:rotate-45 group-hover:scale-110" aria-hidden />
                <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-white/80 text-[var(--accent-strong)] shadow-[0_12px_30px_-14px_rgba(111,88,184,0.7)] transition-transform duration-500 group-hover:-translate-y-1"><I size={28} strokeWidth={1.6} aria-hidden /></span>
              </>
            ) })()}
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink backdrop-blur">{p.category}</span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusTone(p.status)}`}>{p.status}</span>
          {p.experimental && <span className="rounded-full border border-violet/40 bg-[#f3effc] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-strong)]">Experimental</span>}
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug">{p.title}</h3>
        {p.subtitle && <p className="text-sm text-muted">{p.subtitle}</p>}
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.tech.slice(0, 4).map((t) => <li key={t} className="chip">{t}</li>)}
          {p.tech.length > 4 && <li className="chip">+{p.tech.length - 4}</li>}
        </ul>
        <div className="mt-auto flex items-center gap-2 pt-6">
          <button onClick={() => onOpen(p)} className="btn btn-primary px-4 py-2.5 text-[13px]">
            View details <ArrowUpRight size={14} />
          </button>
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-3 py-2.5" aria-label={`${p.title} live demo (opens in a new tab)`} title="Live demo">
              <ExternalLink size={16} />
            </a>
          )}
          {p.githubUrl && (
            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-3 py-2.5" aria-label={`${p.title} on GitHub (opens in a new tab)`} title="Source on GitHub">
              <Github size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

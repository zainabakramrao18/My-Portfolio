import { X, Github, ExternalLink, Play } from 'lucide-react'
import Modal from './Modal'
import { asset, coverFor, statusTone } from '../lib/utils'

export default function ProjectModal({ project: p, onClose, onOpenArtifact }) {
  return (
    <Modal onClose={onClose} labelledBy="project-modal-title" panelClassName="max-h-[92svh] max-w-3xl overflow-y-auto rounded-t-[28px] sm:rounded-[28px]">
      <div className="relative h-44 sm:h-56" style={{ background: coverFor(p.id) }}>
        {p.thumbnail && <img src={asset(p.thumbnail)} alt="" className="h-full w-full object-cover" />}
        <button onClick={onClose} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink hover:bg-white" aria-label="Close project details">
          <X size={18} />
        </button>
      </div>
      <div className="p-6 sm:p-10">
        <div className="flex flex-wrap gap-2">
          <span className="chip bg-white">{p.category}</span>
          <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusTone(p.status)}`}>{p.status}</span>
        </div>
        <h3 id="project-modal-title" className="mt-4 text-3xl font-semibold">{p.title}</h3>
        {p.subtitle && <p className="mt-1 text-muted">{p.subtitle}</p>}
        <p className="mt-5 leading-relaxed text-ink/85">{p.description}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {p.problem && (
            <div className="rounded-2xl bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">Problem</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.problem}</p>
            </div>
          )}
          {p.solution && (
            <div className="rounded-2xl bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">Solution</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.solution}</p>
            </div>
          )}
        </div>

        {p.highlights?.length > 0 && (
          <ul className="mt-6 space-y-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-ink/85"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />{h}</li>
            ))}
          </ul>
        )}

        {p.tech.length > 0 && (
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Built with</p>
            <ul className="mt-3 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="chip bg-white">{t}</li>)}</ul>
          </div>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          {p.artifactId && (
            <button onClick={() => onOpenArtifact(p.artifactId)} className="btn btn-primary"><Play size={15} /> Open in viewer</button>
          )}
          {p.githubUrl && (
            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Github size={16} /> Source on GitHub</a>
          )}
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><ExternalLink size={16} /> Live demo</a>
          )}
          {!p.artifactId && !p.githubUrl && !p.liveUrl && <p className="text-sm text-muted">Source and demo links will be added soon.</p>}
        </div>
      </div>
    </Modal>
  )
}

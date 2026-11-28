import { motion } from 'framer-motion'
import { Github, Maximize2, FileText, Globe, AppWindow } from 'lucide-react'
import { asset, coverFor, statusTone } from '../lib/utils'
import { useState } from 'react'

const typeMeta = {
  html: { label: 'Web app', Icon: AppWindow },
  external: { label: 'External app', Icon: Globe },
  pdf: { label: 'PDF', Icon: FileText },
}

export default function ArtifactCard({ artifact: a, onOpen, index }) {
  const [imgOk, setImgOk] = useState(Boolean(a.thumbnail))
  const T = typeMeta[a.type] || typeMeta.html
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[26px] bg-white shadow-[var(--shadow-soft)] ring-1 ring-black/[0.04]"
    >
      {/* Preview: a framed "screen" with the screenshot */}
      <button
        onClick={() => onOpen(a)}
        className="relative block aspect-[4/3] overflow-hidden text-left"
        style={{ background: coverFor(a.id) }}
        aria-label={`Open ${a.title}`}
      >
        <div className="absolute inset-x-5 top-5 bottom-0 overflow-hidden rounded-t-xl bg-white/80 shadow-[0_20px_40px_-20px_rgba(38,36,51,0.45)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.02]">
          <div className="flex h-6 items-center gap-1.5 border-b border-black/5 bg-white px-3">
            <span className="h-2 w-2 rounded-full bg-[#E7C9E9]" /><span className="h-2 w-2 rounded-full bg-[#C8B9ED]" /><span className="h-2 w-2 rounded-full bg-[#C8DDF5]" />
          </div>
          {imgOk ? (
            <img src={asset(a.thumbnail)} alt={`Preview of ${a.title}`} loading="lazy" onError={() => setImgOk(false)} className="h-full w-full object-cover object-top" />
          ) : (
            <div className="grid h-full place-items-center pb-6 text-[var(--accent-strong)]"><T.Icon size={40} strokeWidth={1.2} /></div>
          )}
        </div>
        <span className="absolute inset-0 flex items-center justify-center bg-[#262433]/0 opacity-0 transition-all duration-500 group-hover:bg-[#262433]/10 group-hover:opacity-100">
          <span className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-lg"><Maximize2 size={14} /> View artifact</span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
          <span className="rounded-full bg-canvas px-2.5 py-0.5 uppercase tracking-[0.1em] text-ink/80">{a.category}</span>
          <span className="flex items-center gap-1 text-muted"><T.Icon size={12} />{T.label}</span>
          {a.status && <span className={`ml-auto rounded-full border px-2.5 py-0.5 ${statusTone(a.status)}`}>{a.status}</span>}
        </div>
        <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{a.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {a.technologies.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
        <div className="mt-auto flex items-center gap-2 pt-6">
          <button onClick={() => onOpen(a)} className="btn btn-primary px-4 py-2.5 text-[13px]"><Maximize2 size={14} /> View Artifact</button>
          {a.githubUrl && (
            <a href={a.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost px-3 py-2.5" aria-label={`${a.title} source on GitHub`}><Github size={16} /></a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Maximize, Minimize, ExternalLink, Github, Info, AlertTriangle, Loader2, RotateCw } from 'lucide-react'
import Modal from './Modal'
import { asset } from '../lib/utils'

// Sandbox defaults. Local artifacts are same-origin with the portfolio, so they
// deliberately do NOT get allow-same-origin (scripts + same-origin could escape the sandbox).
const SANDBOX = {
  html: 'allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads',
  external: 'allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-downloads',
}

export function artifactSrc(a) {
  if (a.type === 'external') return a.externalUrl
  return asset(a.localPath) || a.externalUrl
}

export default function ArtifactViewer({ artifact: a, onClose }) {
  const panelRef = useRef(null)
  const frameRef = useRef(null)
  const [state, setState] = useState('checking') // checking | loading | ready | missing
  const [isFs, setIsFs] = useState(false)
  const [info, setInfo] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const src = artifactSrc(a)
  const canFs = typeof document !== 'undefined' && document.fullscreenEnabled

  // Check that local files exist before framing them (avoids embedding the 404 page)
  useEffect(() => {
    let alive = true
    if (!src) { setState('missing'); return }
    if (a.type === 'external') { setState('loading'); return }
    fetch(src, { method: 'HEAD' })
      .then((r) => alive && setState(r.ok ? 'loading' : 'missing'))
      .catch(() => alive && setState('loading')) // offline / file:// — try anyway
    return () => { alive = false }
  }, [src, a.type])

  useEffect(() => {
    const onFs = () => setIsFs(document.fullscreenElement === panelRef.current)
    document.addEventListener('fullscreenchange', onFs)
    return () => {
      document.removeEventListener('fullscreenchange', onFs)
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    }
  }, [])

  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else panelRef.current?.requestFullscreen?.().catch(() => {})
  }

  const iconBtn = 'grid h-9 w-9 place-items-center rounded-full text-ink/80 transition-colors hover:bg-canvas hover:text-ink'

  return (
    <Modal onClose={onClose} labelledBy="artifact-title" panelRef={panelRef} panelClassName={`flex flex-col ${isFs ? 'h-full max-w-none rounded-none' : 'h-[100svh] sm:h-[90vh] max-w-6xl sm:rounded-[28px]'}`}>
      {/* Toolbar */}
      <div className="flex items-center gap-2 border-b border-black/5 bg-white px-3 py-2 sm:px-4">
        <div className="min-w-0 flex-1 pl-1">
          <p id="artifact-title" className="truncate font-display text-[15px] font-semibold">{a.title}</p>
          <p className="truncate text-xs text-muted">{a.category} · {a.status}</p>
        </div>
        <button className={iconBtn} onClick={() => setInfo((v) => !v)} aria-pressed={info} aria-label="Artifact information" title="Information"><Info size={17} /></button>
        <button className={iconBtn} onClick={() => { setState('loading'); setReloadKey((k) => k + 1) }} aria-label="Reload artifact" title="Reload"><RotateCw size={16} /></button>
        {canFs && (
          <button className={iconBtn} onClick={toggleFs} aria-label={isFs ? 'Exit fullscreen' : 'Fullscreen'} title={isFs ? 'Exit fullscreen' : 'Fullscreen'}>
            {isFs ? <Minimize size={17} /> : <Maximize size={17} />}
          </button>
        )}
        {src && (
          <a className={iconBtn} href={src} target="_blank" rel="noopener noreferrer" aria-label="Open in new tab" title="Open in new tab"><ExternalLink size={17} /></a>
        )}
        {a.githubUrl && (
          <a className={`${iconBtn} hidden sm:grid`} href={a.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="View source on GitHub" title="Source"><Github size={17} /></a>
        )}
        <span className="mx-1 h-6 w-px bg-black/10" aria-hidden />
        <button className={`${iconBtn} bg-canvas`} onClick={onClose} aria-label="Close artifact viewer" title="Close (Esc)"><X size={18} /></button>
      </div>

      {/* Stage */}
      <div className="relative flex-1 bg-[var(--bg-2)]">
        {state === 'missing' ? (
          <div className="grid h-full place-items-center p-8 text-center">
            <div className="max-w-sm">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-amber-50 text-amber-700"><AlertTriangle size={24} /></span>
              <h4 className="mt-4 text-lg font-semibold">This artifact isn’t available right now</h4>
              <p className="mt-2 text-sm text-muted">Its files couldn’t be found. {a.githubUrl ? 'You can still browse the source code.' : ''}</p>
              {a.githubUrl && <a href={a.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6"><Github size={16} /> View source</a>}
            </div>
          </div>
        ) : state !== 'checking' && (
          <iframe
            key={reloadKey}
            ref={frameRef}
            src={src}
            title={a.title}
            className="h-full w-full border-0 bg-white"
            loading="eager"
            referrerPolicy="no-referrer"
            allow="fullscreen; clipboard-write"
            {...(a.type === 'pdf' ? {} : { sandbox: a.sandbox || SANDBOX[a.type] || SANDBOX.html })}
            onLoad={() => setState('ready')}
          />
        )}

        <AnimatePresence>
          {(state === 'checking' || state === 'loading') && (
            <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-0 grid place-items-center bg-[var(--bg-2)]">
              <div className="flex flex-col items-center gap-3 text-sm text-muted">
                <Loader2 className="animate-spin text-[var(--accent-strong)]" size={26} />
                Loading {a.title}…
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {a.type === 'external' && state === 'ready' && (
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-4 py-1.5 text-xs text-muted shadow">
            Blank? Some sites block embedding — use <span className="font-semibold">Open in new tab</span>.
          </p>
        )}

        {/* Info drawer */}
        <AnimatePresence>
          {info && (
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 w-full max-w-sm overflow-y-auto border-l border-black/5 bg-white/95 p-6 backdrop-blur-xl"
              aria-label="Artifact information"
            >
              <p className="eyebrow">About this artifact</p>
              <h4 className="mt-3 text-xl font-semibold">{a.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a.description}</p>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-muted">Category</dt><dd className="text-right font-medium">{a.category}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-muted">Type</dt><dd className="text-right font-medium">{a.type === 'html' ? 'Web app (HTML)' : a.type === 'pdf' ? 'PDF document' : 'External application'}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-muted">Status</dt><dd className="text-right font-medium">{a.status}</dd></div>
                {a.date && <div className="flex justify-between gap-4"><dt className="text-muted">Date</dt><dd className="text-right font-medium">{a.date}</dd></div>}
              </dl>
              <ul className="mt-6 flex flex-wrap gap-1.5">{a.technologies.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
              {a.githubUrl && <a href={a.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6 w-full"><Github size={16} /> Source code</a>}
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  )
}

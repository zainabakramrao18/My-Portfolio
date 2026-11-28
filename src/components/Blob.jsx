// The signature animated blob. Pure CSS layers (see index.css → "Signature blob").
// Pointer parallax is a tiny extra: the whole blob leans toward the cursor on desktop.
import { useEffect, useRef } from 'react'

export default function Blob({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches
    if (reduce || !fine) return
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 18
        const y = (e.clientY / window.innerHeight - 0.5) * 18
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className={`blob-stage ${className}`} aria-hidden="true">
      <div ref={ref} className="absolute inset-0 transition-transform duration-[1200ms] ease-out">
        <div className="blob-float">
          <div className="blob-glow" />
          <div className="blob-spin">
            <div className="blob-core">
              <div className="blob-tint blob-tint-blue" />
              <div className="blob-tint blob-tint-pink" />
              <div className="blob-tint blob-tint-violet" />
              <div className="blob-sheen" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'

// Accessible modal shell: focus trap, Escape to close, scroll lock, focus restore.
// Render inside <AnimatePresence> for exit animations.
let openCount = 0 // modals can overlap briefly during exit animations
export default function Modal({ onClose, labelledBy, children, panelClassName = '', panelRef: externalRef }) {
  const innerRef = useRef(null)
  const panelRef = externalRef || innerRef
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    const prev = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    // Make the page behind the dialog inert, so focus can't wander there
    // (also covers Tab-ing out of an embedded iframe, whose key events we can't see).
    const root = document.getElementById('root')
    openCount += 1
    if (root) root.inert = true
    const panel = panelRef.current
    const focusables = () =>
      [...panel.querySelectorAll('a[href],button:not([disabled]),iframe,input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(
        (el) => el.offsetParent !== null || el === document.fullscreenElement,
      )
    ;(focusables()[0] || panel).focus()

    const onKey = (e) => {
      if (e.key === 'Escape' && !document.fullscreenElement) closeRef.current()
      if (e.key !== 'Tab') return
      const f = focusables()
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      openCount -= 1
      if (root && openCount === 0) root.inert = false
      prev && prev.focus && prev.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="absolute inset-0 bg-[#262433]/35 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`relative w-full overflow-hidden bg-mist shadow-2xl outline-none ${panelClassName}`}
      >
        {children}
      </motion.div>
    </motion.div>,
    document.body,
  )
}

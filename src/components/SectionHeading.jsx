import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, accent, children, id }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="eyebrow"><span className="h-px w-6 bg-current" aria-hidden />{eyebrow}</p>
      <h2 id={id} className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
        {title} {accent && <span className="serif-accent text-[var(--accent-strong)]">{accent}</span>}
      </h2>
      {children && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{children}</p>}
    </Reveal>
  )
}

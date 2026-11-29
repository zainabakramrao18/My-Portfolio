import { GraduationCap, MapPin, Compass, Sigma, BrainCircuit, BarChart3, Workflow, Circle } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'

// Icons used by the focus cards (referenced by name in profile.js)
const focusIcons = { Sigma, BrainCircuit, BarChart3, Workflow }
const tints = ['#efeafb', '#eaf2fc', '#f8eef8', '#ece6f8']

export default function About() {
  const paragraphs = profile.about
  const lead = paragraphs[0]
  const closing = paragraphs.length > 2 ? paragraphs[paragraphs.length - 1] : null
  const body = paragraphs.slice(1, closing ? -1 : undefined)

  return (
    <section id="about" className="section bg-mist" aria-labelledby="about-title">
      <div className="page">
        <SectionHeading id="about-title" eyebrow="About" title="Where analytical thinking" accent="meets intelligent technology." />

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">{lead}</p>
            </Reveal>
            <div className="mt-8 space-y-5">
              {body.map((p, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p className="max-w-[62ch] leading-relaxed text-muted">{p}</p>
                </Reveal>
              ))}
            </div>
            {closing && (
              <Reveal delay={0.1}>
                <blockquote className="mt-10 border-l-2 border-violet pl-5">
                  <p className="serif-accent text-xl leading-snug text-ink sm:text-2xl">“{closing}”</p>
                </blockquote>
              </Reveal>
            )}

            {/* Education — a quiet supporting detail rather than a headline card */}
            <Reveal delay={0.12}>
              <div className="mt-10 flex items-start gap-4 border-t border-black/5 pt-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[var(--accent-strong)]">
                  <GraduationCap size={16} aria-hidden />
                </span>
                <div className="text-sm text-muted">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/60">Education</p>
                  <p className="mt-1"><span className="font-medium text-ink">{profile.degree}</span> — {profile.university}</p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3">
                    <span>{profile.session}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={13} aria-hidden /> {profile.location}</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {profile.focus.map((f, i) => {
                const I = focusIcons[f.icon] || Circle
                return (
                  <Reveal key={f.title} delay={0.06 * i} className="card group p-5 transition-transform duration-300 hover:-translate-y-1">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-2xl text-[var(--accent-strong)] transition-transform duration-500 group-hover:rotate-6"
                      style={{ background: tints[i % tints.length] }}
                    >
                      <I size={18} aria-hidden />
                    </span>
                    <p className="mt-4 font-display font-semibold">{f.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                  </Reveal>
                )
              })}
            </div>

            <Reveal className="card p-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted"><Compass size={14} /> Currently exploring</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.interests.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

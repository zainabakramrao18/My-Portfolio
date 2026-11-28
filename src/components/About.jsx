import { GraduationCap, MapPin, Compass } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'

export default function About() {
  const [lead, ...rest] = profile.about
  return (
    <section id="about" className="section bg-mist" aria-labelledby="about-title">
      <div className="page">
        <SectionHeading id="about-title" eyebrow="About" title="Mathematics first," accent="then everything it unlocks." />

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-xl leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">{lead}</p>
            </Reveal>
            <div className="mt-8 space-y-5">
              {rest.map((p, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p className="leading-relaxed text-muted">{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <blockquote className="mt-10 border-l-2 border-violet pl-5">
                <p className="serif-accent text-xl text-ink">“{profile.approach}”</p>
                <footer className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">My learning approach</footer>
              </blockquote>
            </Reveal>
          </div>

          <div className="space-y-4">
            <Reveal className="card p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-[var(--accent-strong)]"><GraduationCap size={20} /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Education</p>
                  <p className="mt-1 font-display text-lg font-semibold">{profile.degree}</p>
                  <p className="text-sm text-muted">{profile.university}</p>
                  <p className="mt-1 text-sm text-muted">Session {profile.session}</p>
                </div>
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-muted"><MapPin size={14} /> {profile.location}</p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {profile.focus.map((f, i) => (
                <Reveal key={f.title} delay={0.06 * i} className="card p-5 transition-transform duration-300 hover:-translate-y-1">
                  <p className="font-display font-semibold">{f.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="card p-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted"><Compass size={14} /> Interested in</p>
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

import { useState } from 'react'
import { Mail, Linkedin, Github, FileDown, Send, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'
import { asset } from '../lib/utils'

// The form has no backend: it opens the visitor's email app with the message
// pre-filled (mailto:). To receive messages directly, see README → "Contact form".
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const links = [
    { href: `mailto:${profile.email}`, label: 'Email', value: profile.email, Icon: Mail },
    { href: profile.linkedin, label: 'LinkedIn', value: 'Connect on LinkedIn', Icon: Linkedin, ext: true },
    { href: profile.github, label: 'GitHub', value: '@zainabakramrao18', Icon: Github, ext: true },
  ]

  const input = 'mt-2 w-full rounded-2xl border border-black/5 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet focus:ring-4 focus:ring-lavender/40'

  return (
    <section id="contact" className="section relative overflow-hidden" aria-labelledby="contact-title">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blush/50 via-lavender/50 to-sky/60 blur-3xl" aria-hidden />
      <div className="page relative">
        <SectionHeading id="contact-title" eyebrow="Contact" title="Let’s build" accent="something together.">
          Open to collaborations, internships, research opportunities and conversations about AI, data and mathematical problem-solving.
        </SectionHeading>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3">
            {links.map(({ href, label, value, Icon, ext }, i) => (
              <Reveal key={label} delay={0.05 * i}>
                <a href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="card group flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-canvas text-[var(--accent-strong)]"><Icon size={19} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                  <ArrowUpRight size={18} className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.15}>
              {profile.resumeUrl ? (
                <a href={asset(profile.resumeUrl)} download className="btn btn-primary mt-3 w-full py-4"><FileDown size={17} /> Download résumé</a>
              ) : (
                <p className="mt-3 rounded-2xl border border-dashed border-black/10 px-5 py-4 text-sm text-muted">Résumé available on request. Email me and I’ll send it over.</p>
              )}
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="card p-6 sm:p-8" aria-describedby="form-note">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium">Name
                  <input required value={form.name} onChange={set('name')} autoComplete="name" className={input} />
                </label>
                <label className="block text-sm font-medium">Email
                  <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" className={input} />
                </label>
              </div>
              <label className="mt-5 block text-sm font-medium">Message
                <textarea required rows={5} value={form.message} onChange={set('message')} className={`${input} resize-y`} />
              </label>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p id="form-note" className="max-w-xs text-xs text-muted">This opens your email app with the message ready to send.</p>
                <button type="submit" className="btn btn-primary"><Send size={15} /> Compose email</button>
              </div>
              {sent && <p role="status" className="mt-4 text-sm text-[var(--accent-strong)]">Your email app should open now. If it doesn’t, write to {profile.email}.</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

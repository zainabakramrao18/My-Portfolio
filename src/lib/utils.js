// Resolve a path inside /public against Vite's base (works on GitHub Pages sub-paths).
export const asset = (p) => (p ? `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}` : null)

export const isExternal = (url) => /^https?:\/\//.test(url || '')

// Deterministic soft gradient for items without a thumbnail
const palettes = [
  ['#C8B9ED', '#C8DDF5'],
  ['#E7C9E9', '#C8B9ED'],
  ['#C8DDF5', '#E7C9E9'],
  ['#B8A4E3', '#E7C9E9'],
  ['#d9e7f7', '#B8A4E3'],
]
export const coverFor = (id = '') => {
  let h = 2166136261 // FNV-1a
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0
  const [a, b] = palettes[h % palettes.length]
  return `radial-gradient(120% 90% at ${20 + (h % 50)}% 10%, #ffffff 0%, transparent 45%), linear-gradient(135deg, ${a}, ${b})`
}

export const statusTone = (status = '') => {
  const s = status.toLowerCase()
  if (s.includes('complete') || s === 'live') return 'bg-emerald-50 text-emerald-700 border-emerald-100'
  if (s.includes('progress')) return 'bg-sky-50 text-sky-700 border-sky-100'
  if (s.includes('draft') || s.includes('confirm')) return 'bg-amber-50 text-amber-800 border-amber-100'
  return 'bg-white/70 text-[var(--muted)] border-black/5'
}

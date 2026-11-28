import { Sigma, Code2, Sparkles, BrainCircuit, BarChart3, Wrench, Circle } from 'lucide-react'
// Icons referenced by name from data files. Add new ones here (keeps the bundle small).
const map = { Sigma, Code2, Sparkles, BrainCircuit, BarChart3, Wrench }
export default function Icon({ name, ...props }) {
  const C = map[name] || Circle
  return <C aria-hidden {...props} />
}

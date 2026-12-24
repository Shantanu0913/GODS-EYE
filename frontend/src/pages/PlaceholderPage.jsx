import { Construction } from 'lucide-react'

export default function PlaceholderPage({ title }) {
  return (
    <section className="placeholder-page">
      <div className="placeholder-icon"><Construction size={28} /></div>
      <span className="eyebrow">MODULE PLANNED</span>
      <h2>{title}</h2>
      <p>This interface is reserved for a later implementation phase. No simulated interactions are presented as functioning functionality.</p>
      <span className="pending-chip">PENDING IMPLEMENTATION</span>
    </section>
  )
}

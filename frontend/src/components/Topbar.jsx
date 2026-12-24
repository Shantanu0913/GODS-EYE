import { Bell, Search, ShieldCheck } from 'lucide-react'

export default function Topbar({ title, connected }) {
  return (
    <header className="topbar">
      <div>
        <span className="eyebrow">COMMAND CENTER / LIVE</span>
        <h1>{title}</h1>
      </div>
      <div className="topbar-actions">
        <label className="global-search">
          <Search size={16} />
          <input aria-label="Global search" placeholder="Search system" />
        </label>
        <span className={connected ? 'connection connected' : 'connection'}>
          <ShieldCheck size={15} /> {connected ? 'Backend connected' : 'Connecting'}
        </span>
        <button className="icon-button" aria-label="View alerts"><Bell size={18} /><span className="alert-count">3</span></button>
      </div>
    </header>
  )
}

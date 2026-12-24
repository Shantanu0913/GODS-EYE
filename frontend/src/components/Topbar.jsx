import { Bell, Search, ShieldCheck } from 'lucide-react'

const connectionLabels = {
  connecting: 'Connecting',
  connected: 'Connected',
  disconnected: 'Disconnected',
}

export default function Topbar({ title, connectionStatus, onRetry }) {
  return (
    <header className="topbar">
      <div>
        <span className="eyebrow">COMMAND CENTER / PHASE 1</span>
        <h1>{title}</h1>
      </div>
      <div className="topbar-actions">
        <span className="planned-control" title="Search is planned and not available in Phase 1.">
          <Search size={16} />
          <span>Search planned</span>
        </span>
        <span className={`connection ${connectionStatus}`}>
          <ShieldCheck size={15} /> {connectionLabels[connectionStatus] || 'Disconnected'}
        </span>
        {connectionStatus === 'disconnected' ? (
          <button className="retry-button" onClick={onRetry}>Retry</button>
        ) : null}
        <span className="planned-control notification-planned" title="Notifications are planned and not available in Phase 1.">
          <Bell size={17} />
          <span>Alerts planned</span>
        </span>
      </div>
    </header>
  )
}

import {
  Activity, AlertTriangle, BarChart3, BrainCircuit, Camera,
  LayoutDashboard, Map, Settings, UserRoundSearch,
} from 'lucide-react'

const items = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'cameras', label: 'Live Cameras', icon: Camera },
  { id: 'detection', label: 'AI Detection', icon: BrainCircuit },
  { id: 'identity', label: 'Identity Intelligence', icon: UserRoundSearch },
  { id: 'movement', label: 'Movement Analytics', icon: Activity },
  { id: 'alerts', label: 'Alerts & Events', icon: AlertTriangle },
  { id: 'map', label: 'Camera Map', icon: Map },
  { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
  { id: 'settings', label: 'System Settings', icon: Settings },
]

const statusLabels = {
  connecting: ['Connecting', 'Checking backend availability'],
  connected: ['Backend connected', 'Health endpoint responding'],
  disconnected: ['Backend disconnected', 'Health endpoint unavailable'],
}

export default function Sidebar({ activePage, onNavigate, connectionStatus }) {
  const [status, description] = statusLabels[connectionStatus] || statusLabels.disconnected

  return (
    <aside className="sidebar">
      <button className="brand" onClick={() => onNavigate('overview')} aria-label="Go to Overview">
        <div className="brand-mark"><span /></div>
        <div>
          <strong>GOD'S EYE</strong>
          <small>VISUAL INTELLIGENCE</small>
        </div>
      </button>
      <nav aria-label="Primary navigation">
        {items.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={activePage === id ? 'nav-item active' : 'nav-item'}
            aria-label={label}
            onClick={() => onNavigate(id)}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className={`sidebar-status ${connectionStatus}`} role="status" title={description}>
        <span className="status-dot" />
        <div><strong>{status}</strong><small>{description}</small></div>
      </div>
    </aside>
  )
}

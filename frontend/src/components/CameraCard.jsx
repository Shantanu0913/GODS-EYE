import { Camera, CircleDot } from 'lucide-react'

export default function CameraCard({ camera }) {
  const online = camera.status === 'online'
  const offline = camera.status === 'offline'
  const statusClass = online ? 'online' : offline ? 'offline' : 'unknown'
  const statusLabel = online ? 'Online' : offline ? 'Offline' : 'Unavailable'

  return (
    <article className="camera-card">
      <div className="camera-preview">
        <div className="camera-grid" />
        <Camera size={30} />
        <span className={`camera-status ${statusClass}`}>
          <CircleDot size={12} /> Demo status: {statusLabel}
        </span>
        <span className="demo-badge">DEMO FEED · NO VIDEO</span>
      </div>
      <div className="camera-card-body">
        <div>
          <h3>{camera.name || 'Unnamed demo camera'}</h3>
          <p>{camera.id || 'No ID'} · {camera.location || 'Location unavailable'}</p>
        </div>
      </div>
      <div className="camera-card-footer">
        <span>{camera.type || 'Unknown'} · demo source metadata</span>
        <span className="planned-label">Controls planned</span>
      </div>
    </article>
  )
}

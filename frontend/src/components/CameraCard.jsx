import { Camera, CircleDot, MoreVertical, Play, Square } from 'lucide-react'

export default function CameraCard({ camera }) {
  const online = camera.status === 'online'
  return (
    <article className="camera-card">
      <div className="camera-preview">
        <div className="camera-grid" />
        <Camera size={30} />
        <span className={`camera-status ${online ? 'online' : 'offline'}`}>
          <CircleDot size={12} /> {camera.status}
        </span>
        {camera.demo && <span className="demo-badge">DEMO FEED</span>}
      </div>
      <div className="camera-card-body">
        <div>
          <h3>{camera.name}</h3>
          <p>{camera.id} · {camera.location}</p>
        </div>
        <button className="icon-button" aria-label={`Options for ${camera.name}`}><MoreVertical size={17} /></button>
      </div>
      <div className="camera-card-footer">
        <span>{camera.type} source</span>
        <button className={online ? 'process-button stop' : 'process-button'} disabled={!online}>
          {online ? <><Square size={13} /> Stop</> : <><Play size={13} /> Offline</>}
        </button>
      </div>
    </article>
  )
}

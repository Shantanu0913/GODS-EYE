import { Plus } from 'lucide-react'
import CameraCard from '../components/CameraCard'
import Panel from '../components/Panel'

export default function LiveCameras({ cameras, loading }) {
  const cameraList = Array.isArray(cameras) ? cameras : []
  const onlineCount = cameraList.filter((camera) => camera?.status === 'online').length
  const offlineCount = cameraList.filter((camera) => camera?.status === 'offline').length

  return (
    <div>
      <div className="page-toolbar">
        <div><h2>Camera Network</h2><p>{cameraList.length} sources · demonstration inventory</p></div>
        <span className="planned-action" title="Camera management is planned but not available in Phase 1."><Plus size={16} /> Camera management planned</span>
      </div>
      <Panel
        title="Camera Feed Previews"
        subtitle="All cards are simulated inventory, not live video feeds."
        action={<span className="panel-status">{onlineCount} DEMO ONLINE · {offlineCount} DEMO OFFLINE</span>}
      >
        {loading ? (
          <div className="empty-state" role="status">Loading camera inventory…</div>
        ) : cameraList.length === 0 ? (
          <div className="empty-state">No camera inventory is available.</div>
        ) : (
          <div className="camera-grid-view">
            {cameraList.map((camera, index) => (
              <CameraCard key={camera?.id || `camera-${index}`} camera={camera || {}} />
            ))}
          </div>
        )}
      </Panel>
    </div>
  )
}

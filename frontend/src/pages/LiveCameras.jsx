import { Plus } from 'lucide-react'
import CameraCard from '../components/CameraCard'
import Panel from '../components/Panel'

export default function LiveCameras({ cameras }) {
  return (
    <div>
      <div className="page-toolbar">
        <div><h2>Camera Network</h2><p>{cameras.length} sources · demonstration inventory</p></div>
        <button className="primary-button" disabled title="Camera creation will be enabled in Phase 2"><Plus size={16} /> Add Camera <span>Phase 2</span></button>
      </div>
      <Panel title="Live Feed Grid" subtitle="Authorized sources · DEMO PREVIEW" action={<span className="panel-status">3 ONLINE · 1 OFFLINE</span>}>
        <div className="camera-grid-view">
          {cameras.map((camera) => <CameraCard key={camera.id} camera={camera} />)}
        </div>
      </Panel>
    </div>
  )
}

import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Overview from './pages/Overview'
import LiveCameras from './pages/LiveCameras'
import PlaceholderPage from './pages/PlaceholderPage'
import { api } from './services/api'

const titles = {
  overview: 'Command Overview',
  cameras: 'Live Cameras',
  detection: 'AI Detection',
  identity: 'Identity Intelligence',
  movement: 'Movement Analytics',
  alerts: 'Alerts & Events',
  map: 'Camera Map',
  reports: 'Reports & Analytics',
  settings: 'System Settings',
}

export default function App() {
  const [activePage, setActivePage] = useState('overview')
  const [overview, setOverview] = useState(null)
  const [cameras, setCameras] = useState([])
  const [events, setEvents] = useState([])
  const [health, setHealth] = useState(null)
  const [connected, setConnected] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.overview(), api.cameras(), api.events(), api.health()])
      .then(([overviewData, cameraData, eventData, healthData]) => {
        setOverview(overviewData)
        setCameras(cameraData.items)
        setEvents(eventData.items)
        setHealth(healthData)
        setConnected(true)
      })
      .catch((requestError) => {
        setError(requestError.message)
        setConnected(false)
      })
  }, [])

  function renderPage() {
    if (activePage === 'overview') return <Overview overview={overview} health={health} events={events} />
    if (activePage === 'cameras') return <LiveCameras cameras={cameras} />
    return <PlaceholderPage title={titles[activePage]} />
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-content">
        <Topbar title={titles[activePage]} connected={connected} />
        {error && <div className="error-banner">{error}. Start the FastAPI backend on port 8000.</div>}
        <div className="page-content">{renderPage()}</div>
      </main>
    </div>
  )
}

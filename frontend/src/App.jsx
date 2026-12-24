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
  const [connectionStatus, setConnectionStatus] = useState('connecting')
  const [loading, setLoading] = useState(true)
  const [requestErrors, setRequestErrors] = useState([])
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const requests = [
      { name: 'Overview', load: api.overview, save: setOverview },
      { name: 'Cameras', load: api.cameras, save: setCameras },
      { name: 'Events', load: api.events, save: setEvents },
    ]

    setConnectionStatus('connecting')
    setLoading(true)
    const healthRequest = api.health(controller.signal).then(
      (healthData) => {
        if (!controller.signal.aborted) {
          setHealth(healthData)
          setConnectionStatus('connected')
        }
        return { status: 'fulfilled' }
      },
      (reason) => {
        if (!controller.signal.aborted) setConnectionStatus('disconnected')
        return { status: 'rejected', reason }
      },
    )
    const dataRequests = Promise.allSettled(
      requests.map(({ load }) => load(controller.signal)),
    )

    Promise.all([healthRequest, dataRequests]).then(([healthResult, results]) => {
      if (controller.signal.aborted) return
      const failures = []
      results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          requests[index].save(result.value)
          return
        }
        failures.push({
          name: requests[index].name,
          message: result.reason instanceof Error ? result.reason.message : 'Unexpected request failure.',
        })
      })
      if (healthResult.status === 'rejected') {
        failures.push({
          name: 'Health',
          message: healthResult.reason instanceof Error
            ? healthResult.reason.message
            : 'Unexpected request failure.',
        })
      }

      setRequestErrors(failures)
      setLoading(false)
    })

    return () => controller.abort()
  }, [refreshKey])

  function retryRequests() {
    setRefreshKey((current) => current + 1)
  }

  function renderPage() {
    if (activePage === 'overview') return <Overview overview={overview} health={health} events={events} loading={loading} />
    if (activePage === 'cameras') return <LiveCameras cameras={cameras} loading={loading} />
    return <PlaceholderPage title={titles[activePage]} />
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} connectionStatus={connectionStatus} />
      <main className="main-content">
        <Topbar title={titles[activePage]} connectionStatus={connectionStatus} onRetry={retryRequests} />
        {requestErrors.length > 0 && (
          <div className="error-banner" role="alert">
            <div>
              <strong>Some backend requests failed.</strong>
              {requestErrors.map(({ name, message }) => <p key={name}>{name}: {message}</p>)}
            </div>
            <button className="retry-button" onClick={retryRequests}>Retry</button>
          </div>
        )}
        <div className="page-content">{renderPage()}</div>
      </main>
    </div>
  )
}

import { Activity, AlertTriangle, Camera, Car, Radio, UserRound } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell } from 'recharts'
import MetricCard from '../components/MetricCard'
import Panel from '../components/Panel'

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function displayNumber(value) {
  return Number.isFinite(value) ? value : '—'
}

function formatTime(value) {
  if (typeof value !== 'string' || value.length === 0) return 'Time unavailable'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Time unavailable'
  return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(date)
}

export default function Overview({ overview, health, events, loading }) {
  const metrics = isRecord(overview?.metrics) ? overview.metrics : {}
  const activity = Array.isArray(overview?.camera_activity)
    ? overview.camera_activity.filter((point) => isRecord(point) && typeof point.time === 'string' && Number.isFinite(point.detections))
    : []
  const stats = Array.isArray(overview?.detection_stats)
    ? overview.detection_stats.filter((item) => isRecord(item) && typeof item.name === 'string' && Number.isFinite(item.value))
    : []
  const eventList = Array.isArray(events) ? events.filter(isRecord).slice(0, 4) : []
  const colors = ['#55d8ff', '#8e79ff', '#4b7391']
  const value = (key) => (loading && overview === null ? '…' : displayNumber(metrics[key]))

  return (
    <div className="overview">
      <div className="demo-banner"><span>DEMO DATA</span> Camera, detection, event, and host-performance values are simulated; backend connectivity is checked live.</div>
      <div className="metrics-grid">
        <MetricCard label="Total Cameras" value={value('total_cameras')} detail="Simulated inventory" icon={Camera} />
        <MetricCard label="Online Cameras" value={value('online_cameras')} detail="Simulated status" icon={Radio} tone="green" />
        <MetricCard label="Active Detections" value={value('active_detections')} detail="Simulated objects" icon={Activity} tone="violet" />
        <MetricCard label="People Detected" value={value('people_detected')} detail="Simulated count" icon={UserRound} />
        <MetricCard label="Vehicles Detected" value={value('vehicles_detected')} detail="Simulated count" icon={Car} tone="violet" />
        <MetricCard label="Active Alerts" value={value('active_alerts')} detail="Simulated events" icon={AlertTriangle} tone="amber" />
      </div>
      <div className="dashboard-grid">
        <Panel title="Camera Activity" subtitle="Detection volume over time · DEMO" className="activity-panel">
          {loading && overview === null ? <div className="chart-placeholder">Loading activity data…</div> : activity.length === 0 ? (
            <div className="chart-placeholder">No activity data available.</div>
          ) : (
            <div className="chart-height">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activity}>
                  <defs>
                    <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#55d8ff" stopOpacity={0.28}/>
                      <stop offset="95%" stopColor="#55d8ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#202935" vertical={false} />
                  <XAxis dataKey="time" stroke="#667486" tickLine={false} />
                  <YAxis stroke="#667486" tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: '#111820', border: '1px solid #263545' }} />
                  <Area type="monotone" dataKey="detections" stroke="#55d8ff" fill="url(#activityFill)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </Panel>
        <Panel title="Detection Statistics" subtitle="By object class · DEMO" className="stats-panel">
          {loading && overview === null ? <div className="chart-placeholder">Loading detection data…</div> : stats.length === 0 ? (
            <div className="chart-placeholder">No detection statistics available.</div>
          ) : (
            <div className="stats-chart">
              <ResponsiveContainer width="55%" height="100%">
                <PieChart>
                  <Pie data={stats} dataKey="value" innerRadius={48} outerRadius={70} stroke="none">
                    {stats.map((item, index) => <Cell key={item.name} fill={colors[index % colors.length]} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="chart-legend">
                {stats.map((item, index) => (
                  <div key={item.name}><span style={{ background: colors[index % colors.length] }} /><p>{item.name}<strong>{item.value}%</strong></p></div>
                ))}
              </div>
            </div>
          )}
        </Panel>
        <Panel title="Recent System Events" subtitle="Latest operational activity" className="events-panel">
          {loading && events.length === 0 ? <div className="empty-state">Loading events…</div> : eventList.length === 0 ? (
            <div className="empty-state">No system events available.</div>
          ) : (
            <div className="event-list">
              {eventList.map((event, index) => (
                <div className="event-row" key={event.id || `event-${index}`}>
                  <span className={`event-severity ${typeof event.severity === 'string' ? event.severity : ''}`} />
                  <div><strong>{typeof event.type === 'string' ? event.type : 'Event'}</strong><p>{typeof event.camera_id === 'string' ? event.camera_id : 'Camera unavailable'} · {typeof event.description === 'string' ? event.description : 'Description unavailable'}</p></div>
                  <time>{formatTime(event.timestamp)}</time>
                </div>
              ))}
            </div>
          )}
        </Panel>
        <Panel title="System Health" subtitle="Backend status live · measurements simulated" className="health-panel">
          <div className="health-grid">
            <div><span>CPU</span><strong>{displayNumber(health?.metrics?.cpu_percent)}{Number.isFinite(health?.metrics?.cpu_percent) ? '%' : ''}</strong><small>SIMULATED</small></div>
            <div><span>GPU</span><strong>{health?.metrics?.gpu_available === true ? 'Available' : health?.metrics?.gpu_available === false ? 'Unavailable' : '—'}</strong><small>SIMULATED</small></div>
            <div><span>Processing FPS</span><strong>{displayNumber(health?.metrics?.processing_fps)}</strong><small>SIMULATED</small></div>
            <div><span>Inference</span><strong>{displayNumber(health?.metrics?.avg_inference_ms)}{Number.isFinite(health?.metrics?.avg_inference_ms) ? ' ms' : ''}</strong><small>SIMULATED</small></div>
          </div>
        </Panel>
      </div>
    </div>
  )
}

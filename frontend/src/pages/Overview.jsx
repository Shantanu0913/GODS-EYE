import { Activity, AlertTriangle, Camera, Car, Radio, UserRound } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell } from 'recharts'
import MetricCard from '../components/MetricCard'
import Panel from '../components/Panel'

export default function Overview({ overview, health, events }) {
  const metrics = overview?.metrics || {}
  const activity = overview?.camera_activity || []
  const stats = overview?.detection_stats || []
  const colors = ['#55d8ff', '#8e79ff', '#4b7391']

  return (
    <div className="overview">
      <div className="demo-banner"><span>DEMO DATA</span> Phase 1 dashboard values are simulated and clearly separated from live measurements.</div>
      <div className="metrics-grid">
        <MetricCard label="Total Cameras" value={metrics.total_cameras ?? 0} detail="4 demo sources" icon={Camera} />
        <MetricCard label="Online Cameras" value={metrics.online_cameras ?? 0} detail="75% availability" icon={Radio} tone="green" />
        <MetricCard label="Active Detections" value={metrics.active_detections ?? 0} detail="Simulated objects" icon={Activity} tone="violet" />
        <MetricCard label="People Detected" value={metrics.people_detected ?? 0} detail="Demo count" icon={UserRound} />
        <MetricCard label="Vehicles Detected" value={metrics.vehicles_detected ?? 0} detail="Demo count" icon={Car} tone="violet" />
        <MetricCard label="Active Alerts" value={metrics.active_alerts ?? 0} detail="Requires review" icon={AlertTriangle} tone="amber" />
      </div>
      <div className="dashboard-grid">
        <Panel title="Camera Activity" subtitle="Detection volume over time · DEMO" className="activity-panel">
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
        </Panel>
        <Panel title="Detection Statistics" subtitle="By object class · DEMO" className="stats-panel">
          <div className="stats-chart">
            <ResponsiveContainer width="55%" height="100%">
              <PieChart>
                <Pie data={stats} dataKey="value" innerRadius={48} outerRadius={70} stroke="none">
                  {stats.map((_, index) => <Cell key={index} fill={colors[index % colors.length]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-legend">
              {stats.map((item, index) => (
                <div key={item.name}><span style={{ background: colors[index] }} /><p>{item.name}<strong>{item.value}%</strong></p></div>
              ))}
            </div>
          </div>
        </Panel>
        <Panel title="Recent System Events" subtitle="Latest operational activity" className="events-panel">
          <div className="event-list">
            {(events || []).slice(0, 4).map((event) => (
              <div className="event-row" key={event.id}>
                <span className={`event-severity ${event.severity}`} />
                <div><strong>{event.type}</strong><p>{event.camera_id} · {event.description}</p></div>
                <time>{event.timestamp.slice(11, 16)}</time>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="System Health" subtitle="Real host measurements when available" className="health-panel">
          <div className="health-grid">
            <div><span>CPU</span><strong>{health?.metrics?.cpu_percent ?? '--'}%</strong><small>DEMO</small></div>
            <div><span>GPU</span><strong>{health?.metrics?.gpu_available ? 'Available' : 'Unavailable'}</strong><small>DEMO</small></div>
            <div><span>Processing FPS</span><strong>{health?.metrics?.processing_fps ?? '--'}</strong><small>DEMO</small></div>
            <div><span>Inference</span><strong>{health?.metrics?.avg_inference_ms ?? '--'} ms</strong><small>DEMO</small></div>
          </div>
        </Panel>
      </div>
    </div>
  )
}

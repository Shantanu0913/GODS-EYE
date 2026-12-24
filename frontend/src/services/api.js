const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

async function request(path) {
  const response = await fetch(`${API_BASE}${path}`)
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }
  return response.json()
}

export const api = {
  overview: () => request('/analytics/overview'),
  cameras: () => request('/cameras'),
  events: () => request('/events'),
  health: () => request('/health'),
}

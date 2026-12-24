const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1').replace(/\/+$/, '')

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

async function request(path, signal) {
  let response
  try {
    response = await fetch(`${API_BASE}${path}`, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error(`Cannot reach the backend at ${API_BASE}.`)
  }
  if (!response.ok) {
    throw new Error(`Backend request failed (${response.status} ${response.statusText}).`)
  }

  let body
  try {
    body = await response.json()
  } catch {
    throw new Error('Backend returned invalid JSON.')
  }
  if (
    !isRecord(body)
    || !isRecord(body.data)
    || !isRecord(body.meta)
    || typeof body.meta.demo !== 'boolean'
    || !Array.isArray(body.meta.simulated_fields)
  ) {
    throw new Error('Backend returned a response with an invalid structure.')
  }
  return body.data
}

export const api = {
  overview: async (signal) => {
    const data = await request('/analytics/overview', signal)
    if (
      !isRecord(data.metrics)
      || !Array.isArray(data.camera_activity)
      || !Array.isArray(data.detection_stats)
    ) {
      throw new Error('Backend overview data is malformed.')
    }
    return data
  },
  cameras: async (signal) => {
    const data = await request('/cameras', signal)
    if (!Array.isArray(data.items)) throw new Error('Backend camera data is malformed.')
    return data.items
  },
  events: async (signal) => {
    const data = await request('/events', signal)
    if (!Array.isArray(data.items)) throw new Error('Backend event data is malformed.')
    return data.items
  },
  health: async (signal) => {
    const data = await request('/health', signal)
    if (data.status !== 'connected' || !isRecord(data.metrics)) {
      throw new Error('Backend health response is malformed.')
    }
    return data
  },
}

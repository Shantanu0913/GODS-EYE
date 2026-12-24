CAMERAS = [
    {"id": "CAM-001", "name": "North Gate", "location": "Sector A", "type": "IP", "status": "online", "source": "rtsp://authorized.demo/north-gate", "demo": True, "lat": 28.6139, "lng": 77.2090},
    {"id": "CAM-002", "name": "Main Lobby", "location": "Main Building", "type": "IP", "status": "online", "source": "rtsp://authorized.demo/main-lobby", "demo": True, "lat": 28.6145, "lng": 77.2101},
    {"id": "CAM-003", "name": "Parking East", "location": "Parking Area", "type": "Upload", "status": "online", "source": "demo/east-parking.mp4", "demo": True, "lat": 28.6128, "lng": 77.2112},
    {"id": "CAM-004", "name": "West Corridor", "location": "Sector C", "type": "Webcam", "status": "offline", "source": "0", "demo": True, "lat": 28.6132, "lng": 77.2081},
]

EVENTS = [
    {"id": "EVT-1048", "type": "Camera reconnect", "camera_id": "CAM-002", "severity": "info", "status": "resolved", "description": "CAM-002 reconnected successfully.", "timestamp": "2026-12-24T11:58:00+05:30", "demo": True},
    {"id": "EVT-1047", "type": "Restricted-zone entry", "camera_id": "CAM-001", "severity": "critical", "status": "open", "description": "Simulated restricted-zone crossing.", "timestamp": "2026-12-24T11:42:00+05:30", "demo": True},
    {"id": "EVT-1046", "type": "Crowd threshold", "camera_id": "CAM-003", "severity": "warning", "status": "acknowledged", "description": "Simulated crowd threshold exceeded.", "timestamp": "2026-12-24T11:19:00+05:30", "demo": True},
]

SYSTEM_METRICS = {
    "cpu_percent": 38,
    "gpu_available": False,
    "gpu_percent": None,
    "processing_fps": 24.8,
    "avg_inference_ms": 41,
    "backend_status": "connected",
    "demo": True,
}


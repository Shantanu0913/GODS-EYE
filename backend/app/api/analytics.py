from fastapi import APIRouter

from app.api.responses import api_response

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/overview")
def overview():
    return api_response(
        {
            "metrics": {
                "total_cameras": 4,
                "online_cameras": 3,
                "offline_cameras": 1,
                "active_detections": 18,
                "people_detected": 12,
                "vehicles_detected": 6,
                "active_alerts": 3,
            },
            "camera_activity": [
                {"time": "09:00", "detections": 14},
                {"time": "10:00", "detections": 22},
                {"time": "11:00", "detections": 18},
                {"time": "12:00", "detections": 31},
                {"time": "13:00", "detections": 27},
                {"time": "14:00", "detections": 36},
            ],
            "detection_stats": [
                {"name": "Person", "value": 68},
                {"name": "Car", "value": 24},
                {"name": "Motorcycle", "value": 8},
            ],
        },
        demo=True,
    )


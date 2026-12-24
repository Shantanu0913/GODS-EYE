from fastapi import APIRouter, HTTPException

from app.core.demo_data import CAMERAS

router = APIRouter(prefix="/cameras", tags=["Cameras"])


@router.get("")
def list_cameras():
    return {"items": CAMERAS, "demo": True}


@router.get("/{camera_id}")
def get_camera(camera_id: str):
    camera = next((item for item in CAMERAS if item["id"] == camera_id), None)
    if camera is None:
        raise HTTPException(status_code=404, detail="Camera not found")
    return camera


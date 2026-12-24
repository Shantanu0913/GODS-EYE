from fastapi import APIRouter

from app.core.demo_data import EVENTS

router = APIRouter(prefix="/events", tags=["Events"])


@router.get("")
def list_events():
    return {"items": EVENTS, "demo": True}

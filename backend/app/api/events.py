from fastapi import APIRouter

from app.api.responses import api_response
from app.core.demo_data import EVENTS

router = APIRouter(prefix="/events", tags=["Events"])


@router.get("")
def list_events():
    return api_response({"items": EVENTS}, demo=True)

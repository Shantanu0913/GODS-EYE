from fastapi import APIRouter

from app.core.demo_data import SYSTEM_METRICS

router = APIRouter(prefix="/health", tags=["Health"])


@router.get("")
def health():
    return {"status": "healthy", "demo": False, "metrics": SYSTEM_METRICS}


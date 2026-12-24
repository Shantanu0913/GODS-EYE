from fastapi import APIRouter

from app.core.demo_data import SYSTEM_METRICS
from app.api.responses import api_response

router = APIRouter(prefix="/health", tags=["Health"])


@router.get("")
def health():
    return api_response(
        {"status": "connected", "metrics": SYSTEM_METRICS},
        demo=False,
        simulated_fields=[
            "data.metrics.cpu_percent",
            "data.metrics.gpu_available",
            "data.metrics.gpu_percent",
            "data.metrics.processing_fps",
            "data.metrics.avg_inference_ms",
        ],
    )


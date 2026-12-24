from fastapi.testclient import TestClient

from app.main import app
from app.core.config import Settings

client = TestClient(app)


def test_health_endpoint_separates_real_status_from_demo_metrics():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    body = response.json()
    assert body["data"]["status"] == "connected"
    assert body["meta"] == {
        "demo": False,
        "simulated_fields": [
            "data.metrics.cpu_percent",
            "data.metrics.gpu_available",
            "data.metrics.gpu_percent",
            "data.metrics.processing_fps",
            "data.metrics.avg_inference_ms",
        ],
    }
    assert body["data"]["metrics"]["demo"] is True


def test_camera_listing_is_demo():
    response = client.get("/api/v1/cameras")
    assert response.status_code == 200
    body = response.json()
    assert body["meta"]["demo"] is True
    assert len(body["data"]["items"]) == 4


def test_camera_detail_uses_common_response_envelope():
    response = client.get("/api/v1/cameras/CAM-001")
    assert response.status_code == 200
    body = response.json()
    assert body["meta"]["demo"] is True
    assert body["data"]["item"]["id"] == "CAM-001"


def test_unknown_camera_returns_not_found():
    response = client.get("/api/v1/cameras/CAM-999")
    assert response.status_code == 404
    assert response.json() == {
        "data": None,
        "meta": {"demo": False, "simulated_fields": []},
        "error": {"status_code": 404, "message": "Camera not found"},
    }


def test_events_and_analytics_use_common_response_envelope():
    for path in ("/api/v1/events", "/api/v1/analytics/overview"):
        response = client.get(path)
        assert response.status_code == 200
        body = response.json()
        assert set(body) == {"data", "meta"}
        assert set(body["meta"]) == {"demo", "simulated_fields"}
        assert body["meta"]["demo"] is True


def test_cors_origins_are_trimmed_and_normalized():
    settings = Settings(
        allowed_origins=" https://example.com/ , http://localhost:5173 "
    )
    assert settings.cors_origins == [
        "https://example.com",
        "http://localhost:5173",
    ]


def test_cors_preflight_allows_configured_frontend_origin():
    response = client.options(
        "/api/v1/health",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:5173"
    assert "access-control-allow-credentials" not in response.headers


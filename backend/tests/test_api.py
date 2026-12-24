from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_camera_listing_is_demo():
    response = client.get("/api/v1/cameras")
    assert response.status_code == 200
    body = response.json()
    assert body["demo"] is True
    assert len(body["items"]) == 4


def test_unknown_camera_returns_not_found():
    response = client.get("/api/v1/cameras/CAM-999")
    assert response.status_code == 404


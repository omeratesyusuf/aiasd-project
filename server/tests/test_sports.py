from fastapi.testclient import TestClient

from server.main import app

client = TestClient(app)


def test_guest_can_view_sports():
    response = client.get("/sports")

    assert response.status_code == 200
    assert response.json()["sports"] == [
        "football",
        "basketball",
        "running",
        "swimming",
        "triathlon",
    ]
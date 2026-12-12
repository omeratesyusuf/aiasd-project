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


def test_TC_002_01_training_agenda():
    response = client.get("/sports/triathlon/agenda")

    assert response.status_code == 200

    result = response.json()

    assert result["sport"] == "triathlon"
    assert result["agenda"] == [
        {"day": "Pazartesi", "training": "750 metre yüzme"},
        {"day": "Çarşamba", "training": "20 km bisiklet"},
        {"day": "Pazar", "training": "5 km koşu"},
    ]


def test_unknown_sport_agenda():
    response = client.get("/sports/unknown/agenda")

    assert response.status_code == 404

import pytest
from fastapi.testclient import TestClient

from server.main import app

client = TestClient(app)

SPORTS = [
    "football",
    "basketball",
    "running",
    "swimming",
    "triathlon",
]

DAYS = [
    "Pazartesi",
    "Salı",
    "Çarşamba",
    "Perşembe",
    "Cuma",
    "Cumartesi",
    "Pazar",
]


def test_guest_can_view_sports():
    response = client.get("/sports")

    assert response.status_code == 200
    assert response.json()["sports"] == SPORTS


def test_TC_002_01_training_agenda():
    response = client.get("/sports/triathlon/agenda")

    assert response.status_code == 200

    result = response.json()

    assert result["sport"] == "triathlon"

    assert {
        "day": "Pazartesi",
        "training": "750 metre yüzme",
    } in result["agenda"]

    assert {
        "day": "Çarşamba",
        "training": "20 km bisiklet",
    } in result["agenda"]

    assert {
        "day": "Pazar",
        "training": "5 km koşu",
    } in result["agenda"]


@pytest.mark.parametrize("sport", SPORTS)
def test_all_sports_have_weekly_agenda(sport):
    response = client.get(f"/sports/{sport}/agenda")

    assert response.status_code == 200

    result = response.json()

    assert result["sport"] == sport
    assert len(result["agenda"]) == 7

    assert [item["day"] for item in result["agenda"]] == DAYS

    for item in result["agenda"]:
        assert isinstance(item["training"], str)
        assert item["training"].strip()


def test_unknown_sport_agenda():
    response = client.get("/sports/unknown/agenda")

    assert response.status_code == 404

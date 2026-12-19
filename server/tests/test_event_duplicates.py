import pytest
from fastapi.testclient import TestClient

from server.course_login import auth_header_for_tests
from server.main import app

client = TestClient(app)

PAYLOAD = {
    "sport": "football",
    "date": "2026-12-20",
    "time": "10:00",
    "location": "Duplicate Prevention Test",
    "age_range": "18-25",
}


@pytest.fixture(autouse=True)
def isolate_database(monkeypatch):
    monkeypatch.setattr("server.events.database_enabled", lambda: False)


def test_duplicate_event_returns_same_id():
    headers = auth_header_for_tests(client, "duplicate01@example.com")

    first = client.post("/events", headers=headers, json=PAYLOAD)
    second = client.post("/events", headers=headers, json=PAYLOAD)

    assert first.status_code == 201
    assert second.status_code == 201
    assert first.json()["id"] == second.json()["id"]

    response = client.get("/events", headers=headers)
    assert response.status_code == 200

    matching = [event for event in response.json()["events"] if event["id"] == first.json()["id"]]

    assert len(matching) == 1


def test_different_users_can_create_same_event():
    first_headers = auth_header_for_tests(client, "duplicate02@example.com")
    second_headers = auth_header_for_tests(client, "duplicate03@example.com")

    first = client.post("/events", headers=first_headers, json=PAYLOAD)
    second = client.post("/events", headers=second_headers, json=PAYLOAD)

    assert first.status_code == 201
    assert second.status_code == 201
    assert first.json()["id"] != second.json()["id"]


def test_event_owner_flag():
    owner = auth_header_for_tests(client, "duplicate04@example.com")
    other = auth_header_for_tests(client, "duplicate05@example.com")

    created = client.post("/events", headers=owner, json=PAYLOAD)
    assert created.status_code == 201
    event_id = created.json()["id"]

    for headers, expected in [(owner, True), (other, False)]:
        response = client.get("/events", headers=headers)
        assert response.status_code == 200

        matching = [
            item for item in response.json()["events"]
            if item["location"] == PAYLOAD["location"]
        ]
        assert len(matching) == 1
        event = matching[0]
        if expected:
            assert event["id"] == event_id

        assert event["is_owner"] is expected


def test_identical_events_are_listed_once():
    headers_a = auth_header_for_tests(client, "dedup_a@example.com")
    headers_b = auth_header_for_tests(client, "dedup_b@example.com")
    payload = {**PAYLOAD, "location": "Unique Listing Test"}

    first = client.post("/events", headers=headers_a, json=payload)
    second = client.post("/events", headers=headers_b, json=payload)

    assert first.status_code == 201
    assert second.status_code == 201
    assert first.json()["id"] != second.json()["id"]

    for headers, created in [(headers_a, first), (headers_b, second)]:
        response = client.get("/events", headers=headers)
        assert response.status_code == 200

        matching = [
            item for item in response.json()["events"]
            if item["location"] == payload["location"]
        ]

        assert len(matching) == 1
        assert matching[0]["id"] == created.json()["id"]
        assert matching[0]["is_owner"] is True

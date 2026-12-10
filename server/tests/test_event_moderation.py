
from fastapi.testclient import TestClient

from server.main import app
from server.course_login import auth_header_for_tests
from server.events import event_reports

client = TestClient(app)


def create_test_event(headers):
    response = client.post(
        "/events",
        headers=headers,
        json={
            "sport": "football",
            "date": "2026-12-20",
            "time": "10:00",
            "location": "Bakirkoy",
            "age_range": "18-25",
        },
    )

    assert response.status_code == 201
    return response.json()["id"]


def test_report_requires_login():
    response = client.post(
        "/events/999999/report",
        json={"reason": "Inappropriate content"},
    )

    assert response.status_code == 401


def test_report_event():
    owner = auth_header_for_tests(
        client, "event-owner@example.com"
    )
    reporter = auth_header_for_tests(
        client, "event-reporter@example.com"
    )

    event_id = create_test_event(owner)
    before = len(event_reports)

    response = client.post(
        f"/events/{event_id}/report",
        headers=reporter,
        json={"reason": "Inappropriate content"},
    )

    assert response.status_code == 201
    assert response.json()["success"] is True
    assert len(event_reports) == before + 1
    assert event_reports[-1]["event_id"] == event_id
    assert event_reports[-1]["status"] == "pending"


def test_report_unknown_event():
    headers = auth_header_for_tests(
        client, "unknown-event@example.com"
    )

    response = client.post(
        "/events/999999/report",
        headers=headers,
        json={"reason": "Test report"},
    )

    assert response.status_code == 404


def test_report_empty_reason():
    headers = auth_header_for_tests(
        client, "empty-reason@example.com"
    )

    event_id = create_test_event(headers)

    response = client.post(
        f"/events/{event_id}/report",
        headers=headers,
        json={"reason": "   "},
    )

    assert response.status_code == 422


def test_block_requires_login():
    response = client.post("/events/999999/block")

    assert response.status_code == 401


def test_block_event_owner():
    owner = auth_header_for_tests(
        client, "blocked-owner@example.com"
    )
    viewer = auth_header_for_tests(
        client, "blocking-viewer@example.com"
    )
    other = auth_header_for_tests(
        client, "other-owner@example.com"
    )

    event_id = create_test_event(owner)
    second_event_id = create_test_event(owner)
    other_event_id = create_test_event(other)

    response = client.post(
        f"/events/{event_id}/block",
        headers=viewer,
    )

    assert response.status_code == 200
    assert response.json()["success"] is True

    response = client.get("/events", headers=viewer)

    assert response.status_code == 200

    visible_ids = {
        event["id"]
        for event in response.json()["events"]
    }

    assert event_id not in visible_ids
    assert second_event_id not in visible_ids
    assert other_event_id in visible_ids

    response = client.get("/events", headers=other)

    assert response.status_code == 200
    assert event_id in {
        event["id"]
        for event in response.json()["events"]
    }


def test_cannot_block_self():
    headers = auth_header_for_tests(
        client, "self-block@example.com"
    )

    event_id = create_test_event(headers)

    response = client.post(
        f"/events/{event_id}/block",
        headers=headers,
    )

    assert response.status_code == 400


def test_block_unknown_event():
    headers = auth_header_for_tests(
        client, "unknown-block@example.com"
    )

    response = client.post(
        "/events/999999/block",
        headers=headers,
    )

    assert response.status_code == 404

def test_inappropriate_location_rejected():
    headers = auth_header_for_tests(
        client, "content-filter@example.com"
    )

    response = client.post(
        "/events",
        headers=headers,
        json={
            "sport": "football",
            "date": "2026-12-20",
            "time": "10:00",
            "location": "PORNO",
            "age_range": "18-25",
        },
    )

    assert response.status_code == 422


def test_invalid_sport_rejected():
    headers = auth_header_for_tests(
        client, "invalid-sport@example.com"
    )

    response = client.post(
        "/events",
        headers=headers,
        json={
            "sport": "invalid_sport",
            "date": "2026-12-20",
            "time": "10:00",
            "location": "Bakirkoy",
            "age_range": "18-25",
        },
    )

    assert response.status_code == 422


def test_invalid_age_range_rejected():
    headers = auth_header_for_tests(
        client, "invalid-age@example.com"
    )

    response = client.post(
        "/events",
        headers=headers,
        json={
            "sport": "football",
            "date": "2026-12-20",
            "time": "10:00",
            "location": "Bakirkoy",
            "age_range": "invalid",
        },
    )

    assert response.status_code == 422


def test_appropriate_location_accepted():
    headers = auth_header_for_tests(
        client, "valid-content@example.com"
    )

    response = client.post(
        "/events",
        headers=headers,
        json={
            "sport": "football",
            "date": "2026-12-20",
            "time": "10:00",
            "location": "Bakırköy Spor Salonu",
            "age_range": "18-25",
        },
    )

    assert response.status_code == 201


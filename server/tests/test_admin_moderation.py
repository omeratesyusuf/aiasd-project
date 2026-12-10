
from fastapi.testclient import TestClient

from server.main import app
from server.course_login import auth_header_for_tests

client = TestClient(app)

ADMIN_HEADERS = {
    "X-Admin-Key": "local-test-admin-key"
}


def test_admin_requires_key(monkeypatch):
    monkeypatch.setenv(
        "MODERATION_ADMIN_KEY",
        "local-test-admin-key",
    )

    response = client.get("/moderation/reports")

    assert response.status_code == 403


def test_admin_rejects_wrong_key(monkeypatch):
    monkeypatch.setenv(
        "MODERATION_ADMIN_KEY",
        "local-test-admin-key",
    )

    response = client.get(
        "/moderation/reports",
        headers={"X-Admin-Key": "wrong-key"},
    )

    assert response.status_code == 403


def test_admin_not_configured(monkeypatch):
    monkeypatch.delenv(
        "MODERATION_ADMIN_KEY",
        raising=False,
    )

    response = client.get("/moderation/reports")

    assert response.status_code == 503


def test_admin_can_list_reports(monkeypatch):
    monkeypatch.setenv(
        "MODERATION_ADMIN_KEY",
        "local-test-admin-key",
    )

    response = client.get(
        "/moderation/reports",
        headers=ADMIN_HEADERS,
    )

    assert response.status_code == 200
    assert "reports" in response.json()


def create_reported_event():
    owner = auth_header_for_tests(
        client, "moderation-owner@example.com"
    )

    reporter = auth_header_for_tests(
        client, "moderation-reporter@example.com"
    )

    response = client.post(
        "/events",
        headers=owner,
        json={
            "sport": "football",
            "date": "2026-12-20",
            "time": "10:00",
            "location": "Bakirkoy",
            "age_range": "18-25",
        },
    )

    assert response.status_code == 201
    event_id = response.json()["id"]

    response = client.post(
        f"/events/{event_id}/report",
        headers=reporter,
        json={"reason": "Test moderation report"},
    )

    assert response.status_code == 201

    return event_id, response.json()["report_id"]


def test_admin_can_dismiss_report(monkeypatch):
    monkeypatch.setenv(
        "MODERATION_ADMIN_KEY",
        "local-test-admin-key",
    )

    event_id, report_id = create_reported_event()

    response = client.post(
        f"/moderation/reports/{report_id}/dismiss",
        headers=ADMIN_HEADERS,
    )

    assert response.status_code == 200

    response = client.get(
        "/moderation/reports",
        headers=ADMIN_HEADERS,
    )

    report = next(
        item for item in response.json()["reports"]
        if item["id"] == report_id
    )

    assert report["status"] == "dismissed"


def test_admin_can_remove_event(monkeypatch):
    monkeypatch.setenv(
        "MODERATION_ADMIN_KEY",
        "local-test-admin-key",
    )

    event_id, report_id = create_reported_event()

    response = client.delete(
        f"/moderation/events/{event_id}",
        headers=ADMIN_HEADERS,
    )

    assert response.status_code == 200

    response = client.get("/events")

    assert event_id not in {
        event["id"]
        for event in response.json()["events"]
    }

    response = client.get(
        "/moderation/reports",
        headers=ADMIN_HEADERS,
    )

    report = next(
        item for item in response.json()["reports"]
        if item["id"] == report_id
    )

    assert report["status"] == "removed"


def test_normal_user_cannot_moderate(monkeypatch):
    monkeypatch.setenv(
        "MODERATION_ADMIN_KEY",
        "local-test-admin-key",
    )

    headers = auth_header_for_tests(
        client, "normal-user@example.com"
    )

    event_id, report_id = create_reported_event()

    response = client.delete(
        f"/moderation/events/{event_id}",
        headers=headers,
    )

    assert response.status_code == 403

    response = client.post(
        f"/moderation/reports/{report_id}/dismiss",
        headers=headers,
    )

    assert response.status_code == 403

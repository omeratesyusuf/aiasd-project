
from fastapi.testclient import TestClient

from server.main import app
from server.course_login import auth_header_for_tests
from server.chat import daily_counts, chat_reports
from server.events import events, event_owners

client = TestClient(app)


def test_delete_account_requires_login():
    response = client.delete("/auth/account")
    assert response.status_code == 401


def test_delete_account():
    email = "delete-test@example.com"
    headers = auth_header_for_tests(client, email)

    response = client.delete(
        "/auth/account",
        headers=headers,
    )

    assert response.status_code == 200
    assert response.json()["success"] is True

    response = client.get("/auth/me", headers=headers)
    assert response.status_code == 401


def test_delete_account_removes_user_data():
    email = "delete-data@example.com"
    headers = auth_header_for_tests(client, email)

    event_id = 999999

    events.append({"id": event_id})
    event_owners[event_id] = email

    daily_counts[(email, "2026-12-09")] = 5

    chat_reports.append({
        "id": 999999,
        "reported_by": email,
    })

    response = client.delete(
        "/auth/account",
        headers=headers,
    )

    assert response.status_code == 200

    assert not any(
        event["id"] == event_id for event in events
    )

    assert event_id not in event_owners

    assert not any(
        key[0] == email for key in daily_counts
    )

    assert not any(
        report.get("reported_by") == email
        for report in chat_reports
    )

def test_delete_account_preserves_other_users():
    email = "delete-owner@example.com"
    other_email = "other-owner@example.com"

    headers = auth_header_for_tests(client, email)
    other_headers = auth_header_for_tests(client, other_email)

    event_data = {
        "sport": "football",
        "date": "2026-12-20",
        "time": "15:00",
        "location": "Bakirkoy",
        "age_range": "18-30",
    }

    first = client.post(
        "/events", json=event_data, headers=headers
    )
    second = client.post(
        "/events", json=event_data, headers=other_headers
    )

    assert first.status_code == 201
    assert second.status_code == 201

    first_id = first.json()["id"]
    second_id = second.json()["id"]

    try:
        response = client.delete("/auth/account", headers=headers)
        assert response.status_code == 200

        remaining = client.get("/events").json()["events"]
        remaining_ids = {event["id"] for event in remaining}

        assert first_id not in remaining_ids
        assert second_id in remaining_ids

        assert client.get(
            "/auth/me", headers=other_headers
        ).status_code == 200
    finally:
        client.delete("/auth/account", headers=other_headers)


def test_delete_account_invalidates_all_sessions():
    email = "multiple-sessions@example.com"
    headers = auth_header_for_tests(client, email)

    from server import course_login

    second_token = "second-session-for-deletion-test"
    course_login._tokens[second_token] = email

    second_headers = {
        "Authorization": f"Bearer {second_token}"
    }

    assert client.get(
        "/auth/me", headers=second_headers
    ).status_code == 200

    response = client.delete("/auth/account", headers=headers)
    assert response.status_code == 200

    assert client.get(
        "/auth/me", headers=headers
    ).status_code == 401

    assert client.get(
        "/auth/me", headers=second_headers
    ).status_code == 401

def test_delete_account_removes_moderated_event_reports(monkeypatch):
    from server.events import event_reports

    monkeypatch.setenv(
        "MODERATION_ADMIN_KEY",
        "local-test-admin-key",
    )

    owner_email = "moderated-owner@example.com"
    reporter_email = "moderated-reporter@example.com"

    owner_headers = auth_header_for_tests(client, owner_email)
    reporter_headers = auth_header_for_tests(client, reporter_email)

    event_data = {
        "sport": "football",
        "date": "2026-12-20",
        "time": "15:00",
        "location": "Bakirkoy",
        "age_range": "18-30",
    }

    try:
        created = client.post(
            "/events",
            json=event_data,
            headers=owner_headers,
        )

        assert created.status_code == 201
        event_id = created.json()["id"]

        reported = client.post(
            f"/events/{event_id}/report",
            json={"reason": "Test report"},
            headers=reporter_headers,
        )

        assert reported.status_code == 201
        report_id = reported.json()["report_id"]

        removed = client.delete(
            f"/moderation/events/{event_id}",
            headers={"X-Admin-Key": "local-test-admin-key"},
        )

        assert removed.status_code == 200
        assert event_id not in event_owners

        assert any(
            report["id"] == report_id
            and report["status"] == "removed"
            for report in event_reports
        )

        deleted = client.delete(
            "/auth/account",
            headers=owner_headers,
        )

        assert deleted.status_code == 200

        assert not any(
            report["id"] == report_id
            for report in event_reports
        )

        assert client.get(
            "/auth/me",
            headers=reporter_headers,
        ).status_code == 200

    finally:
        client.delete("/auth/account", headers=owner_headers)
        client.delete("/auth/account", headers=reporter_headers)


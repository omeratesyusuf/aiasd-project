from fastapi.testclient import TestClient

from server.main import app
from server.course_login import auth_header_for_tests

client = TestClient(app)


def test_TC_003_02_blank_location_rejected():
    """TC-003-02: Blank locations must be rejected."""

    headers = auth_header_for_tests(
        client, "eventtest@example.com"
    )

    response = client.post(
        "/events",
        headers=headers,
        json={
            "sport": "triathlon",
            "date": "2026-11-05",
            "time": "10:00",
            "location": "   ",
            "age_range": "18-25",
        },
    )

    assert response.status_code == 422
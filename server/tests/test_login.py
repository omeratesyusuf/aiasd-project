
from fastapi.testclient import TestClient
from server.main import app

client = TestClient(app)


def test_TC_001_01_login_code_request():
    """REQ-001: Kullanıcının OTP kodu istemesini test eder."""
    response = client.post(
        "/auth/code",
        json={"email": "test@example.com"}
    )

    assert response.status_code == 200

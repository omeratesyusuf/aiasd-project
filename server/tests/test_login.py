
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


def test_TC_001_02_login_verify():
    """REQ-001: OTP doğrulama testi."""
    response = client.post(
        "/auth/verify",
        json={
            "email": "test@example.com",
            "code": "123456"
        }
    )

    assert response.status_code == 200

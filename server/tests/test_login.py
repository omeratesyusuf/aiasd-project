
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

def test_TC_006_01_health_check():
    """TC-006-01: Sunucunun çalıştığını kontrol eder."""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_TC_001_03_invalid_email():
    """REQ-001: Geçersiz e-posta reddedilmelidir."""
    response = client.post(
        "/auth/code",
        json={"email": "gecersiz-email"}
    )

    assert response.status_code == 422

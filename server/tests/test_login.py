
from pathlib import Path
from uuid import uuid4

from fastapi.testclient import TestClient
from server.main import app

client = TestClient(app)



def test_TC_001_02_login_verify(monkeypatch, tmp_path):
    code_file = tmp_path / "login_code.txt"
    monkeypatch.setenv("AIASD_CODE_FILE", str(code_file))

    email = f"test-{uuid4().hex}@example.com"

    request = client.post("/auth/code", json={"email": email})
    assert request.status_code == 200

    code = code_file.read_text(encoding="utf-8").strip()

    response = client.post(
        "/auth/verify",
        json={"email": email, "code": code}
    )

    print("VERIFY RESPONSE:", response.status_code, response.json())

    assert response.status_code == 200
    assert "token" in response.json()

    
def test_TC_001_01_login_code_request(monkeypatch, tmp_path):
    code_file = tmp_path / "login_code.txt"
    monkeypatch.setenv("AIASD_CODE_FILE", str(code_file))

    email = f"test-{uuid4().hex}@example.com"

    response = client.post("/auth/code", json={"email": email})

    assert response.status_code == 200
    assert code_file.exists()
    assert len(code_file.read_text(encoding="utf-8").strip()) == 4


def test_TC_001_03_invalid_email():
    response = client.post(
        "/auth/code",
        json={"email": "gecersiz-email"}
    )

    assert response.status_code == 422


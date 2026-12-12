from fastapi.testclient import TestClient

from server.chat import chat_reports
from server.course_login import auth_header_for_tests
from server.main import app

client = TestClient(app)


def test_TC_010_01_chat_report(monkeypatch):
    monkeypatch.delenv("DATABASE_URL", raising=False)
    monkeypatch.delenv("PGHOST", raising=False)

    payload = {
        "message": "Yuzme nedir?",
        "answer": "Test answer",
        "reason": "Incorrect information",
    }

    r = client.post("/chat/report", json=payload)
    assert r.status_code == 401

    headers = auth_header_for_tests(client, "report01@example.com")

    before = len(chat_reports)

    r = client.post("/chat/report", json=payload, headers=headers)

    assert r.status_code == 201
    assert r.json()["success"] is True
    assert len(chat_reports) == before + 1
    assert chat_reports[-1]["answer"] == payload["answer"]
    assert chat_reports[-1]["reason"] == payload["reason"]

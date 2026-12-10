from fastapi.testclient import TestClient

from server.course_login import auth_header_for_tests
from server.main import app
from server.chat import daily_counts, DAILY_LIMIT

client = TestClient(app)


def test_TC_009_02_chatbot_answers(monkeypatch):
    monkeypatch.setattr(
        "server.chat.ask_model",
        lambda messages: "Yuzme iyi bir spor dalidir."
    )

    headers = auth_header_for_tests(
        client, "chat02@example.com"
    )

    r = client.post(
        "/chat",
        json={"message": "Yuzme nedir?", "consent": True},
        headers=headers
    )

    assert r.status_code == 200
    assert r.json()["answer"] == "Yuzme iyi bir spor dalidir."


def test_TC_009_03_without_token(monkeypatch):
    monkeypatch.setattr(
        "server.chat.ask_model",
        lambda messages: "Test answer"
    )

    r = client.post(
        "/chat",
        json={"message": "Futbol nedir?"}
    )

    assert r.status_code == 401


def test_TC_009_04_daily_limit(monkeypatch):
    daily_counts.clear()

    monkeypatch.setattr(
        "server.chat.ask_model",
        lambda messages: "Test answer"
    )

    headers = auth_header_for_tests(
        client, "chat04@example.com"
    )

    for _ in range(DAILY_LIMIT):
        r = client.post(
            "/chat",
            json={"message": "Spor nedir?", "consent": True},
            headers=headers
        )
        assert r.status_code == 200

    r = client.post(
        "/chat",
        json={"message": "Another question", "consent": True},
        headers=headers
    )

    assert r.status_code == 429


def test_TC_009_05_llm_failure(monkeypatch):
    def fake_error(messages):
        raise TimeoutError("Fake LLM timeout")

    monkeypatch.setattr(
        "server.chat.ask_model",
        fake_error
    )

    headers = auth_header_for_tests(
        client, "chat05@example.com"
    )

    r = client.post(
        "/chat",
        json={"message": "Kosmak nedir?", "consent": True},
        headers=headers
    )

    assert r.status_code == 503

def test_chat_without_consent(monkeypatch):
    def must_not_call_model(messages):
        raise AssertionError("Gemini must not be called")

    monkeypatch.setattr(
        "server.chat.ask_model",
        must_not_call_model
    )

    headers = auth_header_for_tests(
        client, "no-consent@example.com"
    )

    for payload in [
        {"message": "Spor nedir?"},
        {"message": "Spor nedir?", "consent": False},
    ]:
        r = client.post(
            "/chat",
            json=payload,
            headers=headers
        )

        assert r.status_code == 403


def test_chat_consent_withdrawal(monkeypatch):
    calls = []

    def fake_model(messages):
        calls.append(messages)
        return "Test answer"

    monkeypatch.setattr(
        "server.chat.ask_model",
        fake_model
    )

    headers = auth_header_for_tests(
        client, "withdraw-consent@example.com"
    )

    r = client.post(
        "/chat",
        json={"message": "First question", "consent": True},
        headers=headers
    )

    assert r.status_code == 200
    assert len(calls) == 1

    r = client.post(
        "/chat",
        json={"message": "Second question", "consent": False},
        headers=headers
    )

    assert r.status_code == 403
    assert len(calls) == 1

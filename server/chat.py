import os
import logging
from collections import defaultdict
from datetime import date

from dotenv import load_dotenv
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field

from server.course_login import current_user
from server.database import database_enabled
from server import chat_repository

load_dotenv("server/.env")
router = APIRouter()
daily_counts = defaultdict(int)
DAILY_LIMIT = 20


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1000)
    consent: bool = Field(default=False, strict=True)


def ask_model(messages):
    import requests

    api_key = os.getenv("LLM_API_KEY")
    model = os.getenv("LLM_MODEL", "gemini-2.5-flash")

    if not api_key:
        raise RuntimeError("LLM API key missing")

    url = (
        "https://generativelanguage.googleapis.com/"
        f"v1beta/models/{model}:generateContent"
    )

    response = requests.post(
        url,
        headers={"x-goog-api-key": api_key},
        json={
            "contents": [
                {
                    "parts": [{"text": messages}]
                }
            ]
        },
        timeout=20,
    )

    response.raise_for_status()

    answer = response.json()["candidates"][0]["content"]["parts"][0]["text"]

    if not answer.strip():
        raise RuntimeError("Empty model response")

    return answer


@router.post("/chat")
def chat(body: ChatRequest, user: str = Depends(current_user)):
    if not body.consent:
        raise HTTPException(
            status_code=403,
            detail="Yapay zekâ veri paylaşımı onayı gerekli.",
        )

    today = date.today().isoformat()

    key = (user, today)

    use_database = database_enabled()

    if use_database:
        allowed = chat_repository.reserve_message(
            user, today, DAILY_LIMIT
        )
    else:
        allowed = daily_counts[key] < DAILY_LIMIT

    if not allowed:
        raise HTTPException(
            status_code=429,
            detail="Günlük mesaj sınırına ulaştınız.",
        )

    try:
        answer = ask_model(body.message)
    except Exception as exc:
        if use_database:
            chat_repository.release_message(user, today)

        response = getattr(exc, "response", None)

        logging.error(
            "Gemini error: type=%s, status=%s",
            type(exc).__name__,
            response.status_code if response is not None else "N/A",
        )

        raise HTTPException(
            status_code=503,
            detail="LLM servisi şu anda kullanılamıyor.",
        )

    if not use_database:
        daily_counts[key] += 1

    return {"answer": answer}
class ChatReportRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1000)
    answer: str = Field(min_length=1, max_length=5000)
    reason: str = Field(min_length=1, max_length=500)


chat_reports = []


@router.post("/chat/report", status_code=201)
def report_chat_answer(
    body: ChatReportRequest,
    user: str = Depends(current_user),
):
    if database_enabled():
        report_id = chat_repository.report_answer(body, user)
        return {"success": True, "report_id": report_id}

    report = {
        "id": len(chat_reports) + 1,
        "message": body.message,
        "answer": body.answer,
        "reason": body.reason,
        "reported_by": user,
    }

    chat_reports.append(report)

    return {
        "success": True,
        "report_id": report["id"],
    }

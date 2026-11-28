import os
from collections import defaultdict
from datetime import date

from dotenv import load_dotenv
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field

from server.course_login import current_user

load_dotenv("server/.env")
router = APIRouter()
daily_counts = defaultdict(int)
DAILY_LIMIT = 20


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1000)


@router.post("/chat")
def chat(body: ChatRequest, user: str = Depends(current_user)):
    today = date.today().isoformat()
    key = (user, today)

    if daily_counts[key] >= DAILY_LIMIT:
        raise HTTPException(429, "Günlük mesaj sınırına ulaştınız.")

    api_key = os.getenv("LLM_API_KEY")
    if not api_key:
        raise HTTPException(503, "LLM API henüz yapılandırılmadı.")

    raise HTTPException(503, "LLM bağlantısı henüz tamamlanmadı.")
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

"""
SportSync - FastAPI Server
Week 6: Course login integration
"""

from typing import Annotated

from fastapi import Depends, FastAPI
from fastapi.staticfiles import StaticFiles

from server import course_login
from server.brevo_mail import send_brevo_email

course_login._deliver = send_brevo_email
from server.chat import ChatRequest
from server.chat import chat as chat_handler
from server.course_login import current_user
from server.events import router as events_router
from server.sports import router as sports_router

app = FastAPI(title="SportSync")

# Hocanın hazır giriş sistemini sunucuya ekliyoruz.
app.include_router(course_login.router)
app.include_router(sports_router)
app.include_router(events_router)


@app.post("/chat")
def chat_endpoint(
    body: ChatRequest,
    user: Annotated[str, Depends(current_user)],
):
    return chat_handler(body, user)


@app.get("/health")
def health() -> dict:
    """Sunucunun çalışıp çalışmadığını kontrol eder."""
    return {"status": "ok"}


app.mount("/web", StaticFiles(directory="web", html=True), name="web")

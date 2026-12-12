"""
SportSync - FastAPI Server
Week 6: Course login integration
"""

import os
from typing import Annotated

from fastapi import Depends, FastAPI
from fastapi.staticfiles import StaticFiles

from server import course_login
from server.mailjet_mail import send_mailjet_email

original_deliver = course_login._deliver


def deliver_login_code(email: str, code: str) -> None:
    if os.getenv("AIASD_CODE_FILE"):
        original_deliver(email, code)
    else:
        send_mailjet_email(email, code)


course_login._deliver = deliver_login_code

from server.chat import ChatRequest
from server.chat import chat as chat_handler
from server.chat import router as chat_router
from server.course_login import current_user
from server.events import router as events_router
from server.sports import router as sports_router
from server.account import router as account_router
from server.moderation import router as moderation_router
app = FastAPI(title="SportSync")

app.include_router(course_login.router)
app.include_router(sports_router)
app.include_router(events_router)
app.include_router(chat_router)
app.include_router(account_router)
app.include_router(moderation_router)

@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


app.mount("/web", StaticFiles(directory="web", html=True), name="web")

import psycopg
from fastapi.responses import JSONResponse


@app.exception_handler(psycopg.Error)
async def database_error_handler(request, exc):
    import logging
    logging.getLogger("uvicorn.error").error(
        "DATABASE ERROR: type=%s sqlstate=%s",
        type(exc).__name__,
        getattr(exc, "sqlstate", None)
    )
    return JSONResponse(
        status_code=503,
        content={"detail": "Database temporarily unavailable."},
    )

"""
SportSync - FastAPI Server
Week 6: Course login integration
"""

import os

import psycopg
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from server import course_login
from server.account import router as account_router
from server.chat import router as chat_router
from server.events import router as events_router
from server.mailjet_mail import send_mailjet_email
from server.moderation import router as moderation_router
from server.sports import router as sports_router

original_deliver = course_login._deliver


def deliver_login_code(email: str, code: str) -> None:
    if os.getenv("AIASD_CODE_FILE"):
        original_deliver(email, code)
    else:
        send_mailjet_email(email, code)


course_login._deliver = deliver_login_code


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


@app.exception_handler(psycopg.Error)
async def database_error_handler(request, exc):
    import logging

    logging.getLogger("uvicorn.error").error(
        "DATABASE ERROR: type=%s sqlstate=%s", type(exc).__name__, getattr(exc, "sqlstate", None)
    )
    return JSONResponse(
        status_code=503,
        content={"detail": "Database temporarily unavailable."},
    )

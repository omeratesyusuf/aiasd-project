"""
SportSync - FastAPI Server
Week 6: Course login integration
"""

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from server import course_login
from server.events import router as events_router
from server.sports import router as sports_router

app = FastAPI(title="SportSync")

# Hocanın hazır giriş sistemini sunucuya ekliyoruz.
app.include_router(course_login.router)
app.include_router(sports_router)
app.include_router(events_router)


@app.get("/health")
def health() -> dict:
    """Sunucunun çalışıp çalışmadığını kontrol eder."""
    return {"status": "ok"}


app.mount("/web", StaticFiles(directory="web", html=True), name="web")

from server.chat import router as chat_router
app.include_router(chat_router)

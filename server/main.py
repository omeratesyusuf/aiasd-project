"""
SportSync - FastAPI Server
Week 6: Course login integration
"""

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from server import course_login
from server.events import router as events_router
from server.chat import chat
from server.sports import router as sports_router

app = FastAPI(title="SportSync")

# Hocanın hazır giriş sistemini sunucuya ekliyoruz.
app.include_router(course_login.router)
app.include_router(sports_router)
app.include_router(events_router)
app.add_api_route('/chat', chat, methods=['POST'])


@app.get("/health")
def health() -> dict:
    """Sunucunun çalışıp çalışmadığını kontrol eder."""
    return {"status": "ok"}


app.mount("/web", StaticFiles(directory="web", html=True), name="web")




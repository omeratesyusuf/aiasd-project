
"""
SportSync - FastAPI Server
Week 6: Course login integration
"""

from fastapi import FastAPI
from server import course_login

app = FastAPI(title="SportSync")

# Hocanın hazır giriş sistemini sunucuya ekliyoruz.
app.include_router(course_login.router)


@app.get("/health")
def health() -> dict:
    """Sunucunun çalışıp çalışmadığını kontrol eder."""
    return {"status": "ok"}

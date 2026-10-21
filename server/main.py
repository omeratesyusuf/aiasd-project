
"""
SportSync - FastAPI Server
Week 5: Server skeleton
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, EmailStr

app = FastAPI(title="SportSync")


class CodeRequest(BaseModel):
    email: EmailStr


class VerifyRequest(BaseModel):
    email: EmailStr
    code: str


@app.get("/health")
def health() -> dict:
    """Technical endpoint: checks whether the server is running."""
    return {"status": "ok"}


@app.post("/auth/code")
def request_code(body: CodeRequest) -> dict:
    """REQ-001: Requests an OTP by email. Implemented in Week 6."""
    raise HTTPException(
        status_code=501,
        detail="Not implemented yet: Week 6"
    )


@app.post("/auth/verify")
def verify_code(body: VerifyRequest) -> dict:
    """REQ-001: Verifies the OTP and signs in. Implemented in Week 6."""
    raise HTTPException(
        status_code=501,
        detail="Not implemented yet: Week 6"
    )

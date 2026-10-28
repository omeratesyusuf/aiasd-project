
from fastapi import APIRouter, Depends

from server.course_login import current_user

router = APIRouter(prefix="/sports", tags=["Sports"])

SPORTS = [
    "football",
    "basketball",
    "running",
    "swimming",
    "triathlon",
]

@router.get("")
def list_sports(user=Depends(current_user)):  # noqa: B008
    return {"sports": SPORTS}

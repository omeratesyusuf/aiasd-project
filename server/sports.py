from fastapi import APIRouter

router = APIRouter(prefix="/sports", tags=["Sports"])

SPORTS = [
    "football",
    "basketball",
    "running",
    "swimming",
    "triathlon",
]


@router.get("")
def list_sports():
    return {"sports": SPORTS}
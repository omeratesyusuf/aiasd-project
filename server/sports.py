from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/sports", tags=["Sports"])

SPORTS = [
    "football",
    "basketball",
    "running",
    "swimming",
    "triathlon",
]

AGENDAS = {
    "triathlon": [
        {"day": "Pazartesi", "training": "750 metre yüzme"},
        {"day": "Çarşamba", "training": "20 km bisiklet"},
        {"day": "Pazar", "training": "5 km koşu"},
    ]
}


@router.get("")
def list_sports():
    return {"sports": SPORTS}


@router.get("/{sport}/agenda")
def get_agenda(sport: str):
    if sport not in SPORTS:
        raise HTTPException(
            status_code=404,
            detail="Spor branşı bulunamadı."
        )

    return {
        "sport": sport,
        "agenda": AGENDAS.get(sport, [])
    }
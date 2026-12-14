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
    "football": [
        {"day": "Pazartesi", "training": "30 dakika pas ve top kontrolü"},
        {"day": "Salı", "training": "20 dakika kondisyon"},
        {"day": "Çarşamba", "training": "30 dakika şut çalışması"},
        {"day": "Perşembe", "training": "Dinlenme"},
        {"day": "Cuma", "training": "30 dakika çeviklik çalışması"},
        {"day": "Cumartesi", "training": "45 dakika maç antrenmanı"},
        {"day": "Pazar", "training": "Dinlenme ve esneme"},
    ],
    "basketball": [
        {"day": "Pazartesi", "training": "30 dakika top sürme"},
        {"day": "Salı", "training": "30 dakika şut çalışması"},
        {"day": "Çarşamba", "training": "20 dakika kondisyon"},
        {"day": "Perşembe", "training": "Dinlenme"},
        {"day": "Cuma", "training": "30 dakika pas ve savunma"},
        {"day": "Cumartesi", "training": "45 dakika maç antrenmanı"},
        {"day": "Pazar", "training": "Dinlenme ve esneme"},
    ],
    "running": [
        {"day": "Pazartesi", "training": "20 dakika hafif koşu"},
        {"day": "Salı", "training": "20 dakika yürüyüş"},
        {"day": "Çarşamba", "training": "30 dakika tempolu koşu"},
        {"day": "Perşembe", "training": "Dinlenme"},
        {"day": "Cuma", "training": "20 dakika interval koşu"},
        {"day": "Cumartesi", "training": "40 dakika hafif koşu"},
        {"day": "Pazar", "training": "Dinlenme ve esneme"},
    ],
    "swimming": [
        {"day": "Pazartesi", "training": "400 metre serbest yüzme"},
        {"day": "Salı", "training": "200 metre teknik çalışması"},
        {"day": "Çarşamba", "training": "500 metre dayanıklılık"},
        {"day": "Perşembe", "training": "Dinlenme"},
        {"day": "Cuma", "training": "300 metre teknik yüzme"},
        {"day": "Cumartesi", "training": "600 metre hafif yüzme"},
        {"day": "Pazar", "training": "Dinlenme"},
    ],
    "triathlon": [
        {"day": "Pazartesi", "training": "750 metre yüzme"},
        {"day": "Salı", "training": "Dinlenme ve esneme"},
        {"day": "Çarşamba", "training": "20 km bisiklet"},
        {"day": "Perşembe", "training": "400 metre hafif yüzme"},
        {"day": "Cuma", "training": "10 km hafif bisiklet"},
        {"day": "Cumartesi", "training": "Dinlenme"},
        {"day": "Pazar", "training": "5 km koşu"},
    ],
}


@router.get("")
def list_sports():
    return {"sports": SPORTS}


@router.get("/{sport}/agenda")
def get_agenda(sport: str):
    if sport not in SPORTS:
        raise HTTPException(
            status_code=404,
            detail="Spor branşı bulunamadı.",
        )

    return {"sport": sport, "agenda": AGENDAS[sport]}

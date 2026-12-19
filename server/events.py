import re
import unicodedata
from datetime import date, time
from itertools import count
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, Field, field_validator

from server import event_repository
from server.course_login import current_user
from server.database import database_enabled

router = APIRouter(prefix="/events", tags=["events"])

events = []
event_owners = {}
next_id = count(1)

event_reports = []
blocked_users = {}
next_report_id = count(1)
optional_bearer = HTTPBearer(auto_error=False)

ALLOWED_SPORTS = {
    "triathlon",
    "running",
    "swimming",
    "football",
    "basketball",
}

ALLOWED_AGES = {"18-25", "26-35", "36+", "18-30"}

BLOCKED_WORDS = {
    "fuck",
    "shit",
    "porn",
    "porno",
    "siktir",
    "orospu",
}


def contains_inappropriate_content(value: str) -> bool:
    normalized = unicodedata.normalize("NFKC", value).casefold()

    words = set(re.findall(r"\w+", normalized))

    return bool(words & BLOCKED_WORDS)


class EventCreate(BaseModel):
    sport: str
    date: date
    time: time
    location: str = Field(min_length=1, max_length=150)
    age_range: str

    @field_validator("location")
    @classmethod
    def validate_location(cls, value: str) -> str:
        cleaned = value.strip()

        if not cleaned:
            raise ValueError("Location cannot be empty")

        if contains_inappropriate_content(cleaned):
            raise ValueError("Inappropriate content")

        return cleaned

    @field_validator("sport")
    @classmethod
    def validate_sport(cls, value: str) -> str:
        if value not in ALLOWED_SPORTS:
            raise ValueError("Invalid sport")

        return value

    @field_validator("age_range")
    @classmethod
    def validate_age_range(cls, value: str) -> str:
        if value not in ALLOWED_AGES:
            raise ValueError("Invalid age range")

        return value


@router.post("", status_code=201)
def create_event(event: EventCreate, user: str = Depends(current_user)):
    if database_enabled():
        return event_repository.create_event(event, user)

    payload = event.model_dump(mode="json")

    for existing in events:
        if event_owners.get(existing["id"]) == user and all(
            existing.get(key) == value for key, value in payload.items()
        ):
            return existing

    new_event = {
        "id": next(next_id),
        **payload,
    }

    events.append(new_event)
    event_owners[new_event["id"]] = user

    return new_event


@router.get("")
def list_events(
    credentials: Annotated[
        HTTPAuthorizationCredentials | None,
        Depends(optional_bearer),
    ],
):
    user = current_user(credentials) if credentials else None

    if database_enabled():
        return {"events": event_repository.list_events(user)}

    blocked = blocked_users.get(user, set())
    unique = {}

    for event in events:
        owner = event_owners.get(event["id"])

        if owner in blocked:
            continue

        is_owner = user is not None and owner == user
        key = tuple(
            event[field]
            for field in ("sport", "date", "time", "location", "age_range")
        )

        if key not in unique or (
            is_owner and not unique[key]["is_owner"]
        ):
            unique[key] = {**event, "is_owner": is_owner}

    return {
        "events": sorted(unique.values(), key=lambda event: event["id"])
    }



class EventReportRequest(BaseModel):
    reason: str = Field(min_length=1, max_length=500)


@router.post("/{event_id}/report", status_code=201)
def report_event(
    event_id: int,
    body: EventReportRequest,
    user: str = Depends(current_user),
):
    if database_enabled():
        reason = body.reason.strip()

        if not reason:
            raise HTTPException(status_code=422, detail="Bildirim gerekçesi boş olamaz.")

        report_id = event_repository.report_event(event_id, reason, user)

        if report_id is None:
            raise HTTPException(status_code=404, detail="Etkinlik bulunamadı.")

        return {"success": True, "report_id": report_id}

    event = next(
        (item for item in events if item["id"] == event_id),
        None,
    )

    if event is None:
        raise HTTPException(
            status_code=404,
            detail="Etkinlik bulunamadı.",
        )

    reason = body.reason.strip()

    if not reason:
        raise HTTPException(
            status_code=422,
            detail="Bildirim gerekçesi boş olamaz.",
        )

    report = {
        "id": next(next_report_id),
        "event_id": event_id,
        "event_owner": event_owners.get(event_id),
        "reason": reason,
        "reported_by": user,
        "status": "pending",
    }

    event_reports.append(report)

    return {
        "success": True,
        "report_id": report["id"],
    }


@router.post("/{event_id}/block")
def block_event_owner(
    event_id: int,
    user: str = Depends(current_user),
):
    if database_enabled():
        result = event_repository.block_event_owner(event_id, user)

        if result == "not_found":
            raise HTTPException(status_code=404, detail="Etkinlik bulunamadı.")

        if result == "self_block":
            raise HTTPException(status_code=400, detail="Kendini engelleyemezsin.")

        return {"success": True}

    owner = event_owners.get(event_id)

    if owner is None:
        raise HTTPException(
            status_code=404,
            detail="Etkinlik sahibi bulunamadı.",
        )

    if owner == user:
        raise HTTPException(
            status_code=400,
            detail="Kendini engelleyemezsin.",
        )

    blocked_users.setdefault(user, set()).add(owner)

    return {"success": True}

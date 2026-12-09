
from datetime import date, time
from itertools import count

from fastapi import APIRouter, Depends
from server.course_login import current_user
from pydantic import BaseModel, Field, field_validator

router = APIRouter(prefix="/events", tags=["events"])

events = []
event_owners = {}
next_id = count(1)


class EventCreate(BaseModel):
    sport: str
    date: date
    time: time
    location: str = Field(min_length=1)
    age_range: str

    @field_validator("location")
    @classmethod
    def validate_location(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Location cannot be empty")
        return cleaned


@router.post("", status_code=201)
def create_event(event: EventCreate, user: str = Depends(current_user)):
    new_event = {
        "id": next(next_id),
        **event.model_dump(mode="json"),
    }

    events.append(new_event)
    event_owners[new_event["id"]] = user

    return new_event


@router.get("")
def list_events():
    return {"events": events}


from fastapi import APIRouter, Depends

from server import course_login
from server.course_login import current_user
from server.events import events, event_owners
from server.chat import daily_counts, chat_reports

router = APIRouter(tags=["account"])


@router.delete("/auth/account")
def delete_account(user: str = Depends(current_user)):

    # Delete events owned by this user.
    owned_ids = {
        event_id
        for event_id, owner in event_owners.items()
        if owner == user
    }

    events[:] = [
        event for event in events
        if event["id"] not in owned_ids
    ]

    for event_id in owned_ids:
        event_owners.pop(event_id, None)

    # Delete chatbot reports belonging to this user.
    chat_reports[:] = [
        report for report in chat_reports
        if report.get("reported_by") != user
    ]

    # Delete daily chatbot usage data.
    for key in list(daily_counts):
        if key[0] == user:
            daily_counts.pop(key, None)

    # Delete pending authentication data.
    course_login._pending.pop(user, None)
    course_login._wrong.pop(user, None)
    course_login._locked_until.pop(user, None)

    # Invalidate every session belonging to this user.
    for token, email in list(course_login._tokens.items()):
        if email == user:
            course_login._tokens.pop(token, None)

    return {"success": True}

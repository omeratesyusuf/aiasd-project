from fastapi import APIRouter, Depends

from server import course_login
from server.database import database_enabled, get_connection
from server.course_login import current_user
from server.events import (
    events,
    event_owners,
    event_reports,
    blocked_users,
)
from server.chat import daily_counts, chat_reports

router = APIRouter(tags=["account"])


@router.delete("/auth/account")
def delete_account(user: str = Depends(current_user)):

    if database_enabled():
        with get_connection() as conn:
            conn.execute(
                "DELETE FROM sportsync.events WHERE owner_email = %s",
                (user,),
            )
            conn.execute(
                "DELETE FROM sportsync.event_reports "
                "WHERE reported_by = %s OR event_owner = %s",
                (user, user),
            )
            conn.execute(
                "DELETE FROM sportsync.blocked_users "
                "WHERE user_email = %s OR blocked_email = %s",
                (user, user),
            )
            conn.execute(
                "DELETE FROM sportsync.chat_reports WHERE reported_by = %s",
                (user,),
            )
            conn.execute(
                "DELETE FROM sportsync.daily_counts WHERE user_email = %s",
                (user,),
            )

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

    event_reports[:] = [
        report for report in event_reports
        if report.get("reported_by") != user
        and report.get("event_owner") != user
        and report.get("event_id") not in owned_ids
    ]

    blocked_users.pop(user, None)

    for blocked in blocked_users.values():
        blocked.discard(user)

    chat_reports[:] = [
        report for report in chat_reports
        if report.get("reported_by") != user
    ]

    for key in list(daily_counts):
        if key[0] == user:
            daily_counts.pop(key, None)

    course_login._pending.pop(user, None)
    course_login._wrong.pop(user, None)
    course_login._locked_until.pop(user, None)

    for token, email in list(course_login._tokens.items()):
        if email == user:
            course_login._tokens.pop(token, None)

    return {"success": True}
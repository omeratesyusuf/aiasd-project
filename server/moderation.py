
import os
import secrets

from fastapi import APIRouter, Depends, Header, HTTPException

from server.events import events, event_owners, event_reports

router = APIRouter(
    prefix="/moderation",
    tags=["moderation"],
)


def require_admin(
    x_admin_key: str | None = Header(default=None),
):
    expected = os.getenv("MODERATION_ADMIN_KEY")

    if not expected:
        raise HTTPException(
            status_code=503,
            detail="Moderation is not configured",
        )

    if not x_admin_key or not secrets.compare_digest(
        x_admin_key.encode("utf-8"),
        expected.encode("utf-8"),
    ):
        raise HTTPException(
            status_code=403,
            detail="Admin access required",
        )


@router.get("/reports")
def list_reports(admin=Depends(require_admin)):
    return {
        "reports": [
            {
                **report,
                "event": next(
                    (
                        event for event in events
                        if event["id"] == report["event_id"]
                    ),
                    None,
                ),
            }
            for report in event_reports
        ]
    }


@router.post("/reports/{report_id}/dismiss")
def dismiss_report(
    report_id: int,
    admin=Depends(require_admin),
):
    report = next(
        (
            item for item in event_reports
            if item["id"] == report_id
        ),
        None,
    )

    if report is None:
        raise HTTPException(
            status_code=404,
            detail="Report not found",
        )

    if report["status"] != "pending":
        raise HTTPException(
            status_code=409,
            detail="Report already reviewed",
        )

    report["status"] = "dismissed"

    return {"success": True}


@router.delete("/events/{event_id}")
def remove_event(
    event_id: int,
    admin=Depends(require_admin),
):
    if not any(
        event["id"] == event_id for event in events
    ):
        raise HTTPException(
            status_code=404,
            detail="Event not found",
        )

    events[:] = [
        event for event in events
        if event["id"] != event_id
    ]

    event_owners.pop(event_id, None)

    for report in event_reports:
        if report["event_id"] == event_id:
            report["status"] = "removed"

    return {"success": True}


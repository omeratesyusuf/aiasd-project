from server.database import get_connection


def create_event(event, user):
    with get_connection() as conn:
        return conn.execute(
            """
            INSERT INTO sportsync.events
            (sport, date, time, location, age_range, owner_email)
            VALUES (%s, %s, %s, %s, %s, %s)
            RETURNING id, sport, date, time, location, age_range
            """,
            (
                event.sport,
                event.date,
                event.time,
                event.location,
                event.age_range,
                user,
            ),
        ).fetchone()


def list_events(user=None):
    with get_connection() as conn:
        return conn.execute(
            """
            SELECT e.id, e.sport, e.date, e.time,
                   e.location, e.age_range
            FROM sportsync.events e
            WHERE NOT EXISTS (
                SELECT 1
                FROM sportsync.blocked_users b
                WHERE b.user_email = %s
                AND b.blocked_email = e.owner_email
            )
            ORDER BY e.id
            """,
            (user,),
        ).fetchall()



def report_event(event_id, reason, user):
    with get_connection() as conn:
        event = conn.execute(
            "SELECT owner_email FROM sportsync.events "
            "WHERE id = %s FOR UPDATE",
            (event_id,),
        ).fetchone()

        if event is None:
            return None

        report = conn.execute(
            '''
            INSERT INTO sportsync.event_reports
            (event_id, event_owner, reported_by, reason)
            VALUES (%s, %s, %s, %s)
            RETURNING id
            ''',
            (event_id, event["owner_email"], user, reason),
        ).fetchone()

        return report["id"]


def block_event_owner(event_id, user):
    with get_connection() as conn:
        event = conn.execute(
            "SELECT owner_email FROM sportsync.events "
            "WHERE id = %s FOR UPDATE",
            (event_id,),
        ).fetchone()

        if event is None:
            return "not_found"

        owner = event["owner_email"]

        if owner == user:
            return "self_block"

        conn.execute(
            '''
            INSERT INTO sportsync.blocked_users
            (user_email, blocked_email)
            VALUES (%s, %s)
            ON CONFLICT (user_email, blocked_email)
            DO NOTHING
            ''',
            (user, owner),
        )

        return "success"



def list_reports():
    with get_connection() as conn:
        return conn.execute(
            '''
            SELECT r.id, r.event_id, r.event_owner,
                   r.reported_by, r.reason, r.status,
                   CASE WHEN e.id IS NULL THEN NULL
                   ELSE jsonb_build_object(
                       'id', e.id,
                       'sport', e.sport,
                       'date', e.date,
                       'time', e.time,
                       'location', e.location,
                       'age_range', e.age_range
                   ) END AS event
            FROM sportsync.event_reports r
            LEFT JOIN sportsync.events e
                ON e.id = r.event_id
            ORDER BY r.id
            '''
        ).fetchall()


def dismiss_report(report_id):
    with get_connection() as conn:
        report = conn.execute(
            "SELECT status FROM sportsync.event_reports "
            "WHERE id = %s FOR UPDATE",
            (report_id,),
        ).fetchone()

        if report is None:
            return "not_found"

        if report["status"] != "pending":
            return "already_reviewed"

        conn.execute(
            "UPDATE sportsync.event_reports "
            "SET status = 'dismissed' WHERE id = %s",
            (report_id,),
        )

        return "success"


def remove_event(event_id):
    with get_connection() as conn:
        result = conn.execute(
            "DELETE FROM sportsync.events "
            "WHERE id = %s RETURNING id",
            (event_id,),
        ).fetchone()

        if result is None:
            return False

        conn.execute(
            "UPDATE sportsync.event_reports "
            "SET status = 'removed' WHERE event_id = %s",
            (event_id,),
        )

        return True

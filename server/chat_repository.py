from server.database import get_connection


def reserve_message(user, today, limit):
    with get_connection() as conn:
        result = conn.execute(
            """
            INSERT INTO sportsync.daily_counts
                (user_email, usage_date, message_count)
            VALUES (%s, %s, 1)
            ON CONFLICT (user_email, usage_date)
            DO UPDATE SET message_count =
                daily_counts.message_count + 1
            WHERE daily_counts.message_count < %s
            RETURNING message_count
            """,
            (user, today, limit),
        ).fetchone()

        return result is not None


def release_message(user, today):
    with get_connection() as conn:
        conn.execute(
            """
            UPDATE sportsync.daily_counts
            SET message_count = GREATEST(message_count - 1, 0)
            WHERE user_email = %s AND usage_date = %s
            """,
            (user, today),
        )


def report_answer(body, user):
    with get_connection() as conn:
        report = conn.execute(
            """
            INSERT INTO sportsync.chat_reports
                (message, answer, reason, reported_by)
            VALUES (%s, %s, %s, %s)
            RETURNING id
            """,
            (body.message, body.answer, body.reason, user),
        ).fetchone()

        return report["id"]

import os

import psycopg
from psycopg.rows import dict_row


def database_enabled() -> bool:
    return bool(os.getenv("PGHOST") or os.getenv("DATABASE_URL"))


def get_connection():
    if os.getenv("PGHOST"):
        return psycopg.connect(
            host=os.environ["PGHOST"].strip(),
            user=os.environ["PGUSER"].strip(),
            password=os.environ["PGPASSWORD"],
            dbname=os.environ["PGDATABASE"].strip(),
            port=int(os.getenv("PGPORT", "5432")),
            sslmode="require",
            channel_binding="require",
            connect_timeout=10,
            row_factory=dict_row,
        )

    database_url = os.getenv("DATABASE_URL")

    if not database_url:
        raise RuntimeError("Database is not configured")

    return psycopg.connect(
        database_url.strip(),
        sslmode="require",
        connect_timeout=10,
        row_factory=dict_row,
    )

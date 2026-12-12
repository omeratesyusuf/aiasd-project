import os

import psycopg
from psycopg.rows import dict_row


def database_enabled() -> bool:
    return bool(os.getenv("DATABASE_URL"))


def get_connection():
    database_url = os.getenv("DATABASE_URL")

    if not database_url:
        raise RuntimeError("DATABASE_URL is not configured")

    import logging
    from psycopg.conninfo import conninfo_to_dict

    logger = logging.getLogger("uvicorn.error")

    database_url = database_url.strip()

    logger.warning(
        "DB CHECK: uri_prefix=%s length=%s whitespace=%s",
        database_url.startswith("postgresql://"),
        len(database_url),
        any(c.isspace() for c in database_url)
    )

    try:
        params = conninfo_to_dict(database_url)
        logger.warning(
            "DB CHECK: format_valid=True neon_host=%s app_user=%s",
            params.get("host", "").endswith(".neon.tech"),
            params.get("user") == "sportsync_app"
        )
    except psycopg.Error:
        logger.error("DB CHECK: format_valid=False")
        raise

    return psycopg.connect(
        database_url,
        sslmode="require",
        connect_timeout=10,
        row_factory=dict_row,
    )
import json
import os
import urllib.error
import urllib.request

from fastapi import HTTPException


def send_brevo_email(email: str, code: str) -> None:
    api_key = os.getenv("BREVO_API_KEY")
    sender = os.getenv("SMTP_FROM")

    if not api_key or not sender:
        raise HTTPException(
            status_code=503,
            detail="Brevo configuration is missing",
        )

    payload = {
        "sender": {"email": sender, "name": "SportSync"},
        "to": [{"email": email}],
        "subject": "SportSync doğrulama kodu",
        "textContent": (
            f"SportSync doğrulama kodunuz: {code}. "
            "Kod 10 dakika geçerlidir."
        ),
    }

    request = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            if response.status not in (200, 201, 202):
                raise HTTPException(
                    status_code=503,
                    detail="Brevo did not accept the email",
                )
    except urllib.error.HTTPError as error:
        error_body = error.read().decode("utf-8", errors="replace")
        print(
            f"Brevo API HTTP {error.code}: {error_body}",
            flush=True,
        )
        raise HTTPException(
            status_code=503,
            detail=f"Brevo API HTTP {error.code}",
        ) from error
    except (urllib.error.URLError, TimeoutError) as error:
        raise HTTPException(
            status_code=503,
            detail=f"Brevo connection failed: {error}",
        ) from error
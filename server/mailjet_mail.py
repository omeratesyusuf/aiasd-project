import os
import requests

from fastapi import HTTPException


def send_mailjet_email(email: str, code: str) -> None:
    api_key = os.getenv("MAILJET_API_KEY")
    secret_key = os.getenv("MAILJET_SECRET_KEY")
    sender = os.getenv("SMTP_FROM")

    if not api_key or not secret_key or not sender:
        raise HTTPException(
            status_code=503,
            detail="Mailjet configuration is missing"
        )

    payload = {
        "Messages": [
            {
                "From": {
                    "Email": sender,
                    "Name": "SportSync"
                },
                "To": [
                    {"Email": email}
                ],
                "Subject": "SportSync doğrulama kodu",
                "TextPart": (
                    f"SportSync doğrulama kodunuz: {code}"
                )
            }
        ]
    }

    try:
        response = requests.post(
            "https://api.mailjet.com/v3.1/send",
            auth=(api_key, secret_key),
            json=payload,
            timeout=15
        )

        response.raise_for_status()

        messages = response.json().get("Messages", [])

        if not messages or messages[0].get("Status") != "success":
            raise HTTPException(
                status_code=503,
                detail="Mailjet rejected the email"
            )

    except (requests.RequestException, ValueError) as error:
        print("Mailjet email delivery failed", flush=True)

        raise HTTPException(
            status_code=503,
            detail="Mailjet email delivery failed"
        ) from error

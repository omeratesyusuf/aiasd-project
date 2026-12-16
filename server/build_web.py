import json
import os
import re
from pathlib import Path

email = os.environ.get("WEB_REVIEW_EMAIL", "").strip()
code = os.environ.get("WEB_REVIEW_CODE", "").strip()

if not email or not re.fullmatch(r"\d{4}", code):
    raise SystemExit("Web review build settings are missing or invalid.")

config = {"email": email, "code": code}

Path("web/review-config.js").write_text(
    "window.SPORTSYNC_REVIEW = " + json.dumps(config) + ";\n",
    encoding="utf-8"
)

print("Web review configuration generated.")

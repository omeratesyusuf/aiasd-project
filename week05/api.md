# API Contract — SportSync

| Method | Path | Request | Response | Errors | REQ |
|---|---|---|---|---|---|
| GET | /health | - | 200 {"status": "ok"} | - | - |
| POST | /auth/code | {"email": "test@example.com"} | 200 {"sent": true} | 422: Geçersiz e-posta; 429: Çok sık kod isteği | REQ-001 |
| POST | /auth/verify | {"email": "test@example.com", "code": "123456"} | 200 {"token": "session_token"} | 401: Yanlış veya süresi dolmuş OTP; 422: Geçersiz veri; 429: 3 hatalı deneme sonrası 15 dakika kilit | REQ-001 |
| GET | /auth/me | Authorization: Bearer token | 200 {"email": "test@example.com"} | 401: Giriş yapılmamış veya geçersiz token | REQ-001 |
| GET | /sports | Authorization: Bearer token | 200 {"sports": ["football", "basketball", "running", "swimming", "triathlon"]} | 401: Giriş gerekli | REQ-002 |
| GET | /events | Authorization: Bearer token | 200 {"events": []} | 401: Giriş gerekli | REQ-003 |
| POST | /events | {"sport": "football", "date": "2026-11-20", "time": "15:00", "location": "Bakırköy"} | 201 {"id": 1, "sport": "football", "date": "2026-11-20", "time": "15:00", "location": "Bakırköy"} | 400: Eksik veya geçersiz bilgi; 401: Giriş gerekli | REQ-003 |
| POST | /chat | {"message":"Ko?u antrenman? nas?l planlan?r?"} + Authorization: Bearer token | 200 {"answer":"..."} | 401: Giri? gerekli; 429: G?nl?k mesaj s?n?r?; 503: LLM servisi kullan?lam?yor | REQ-009 |
| POST | /chat/report | {"message":"...", "answer":"...", "reason":"..."} + Authorization: Bearer token | 201 {"success":true,"report_id":1} | 401: Giriş gerekli; 422: Geçersiz veri | REQ-010 |
# API Contract — SportSync

| Method | Path | Request | Response | Errors | REQ |
|---|---|---|---|---|---|
| GET | /health | - | 200 {"status":"ok"} | - | - |
| POST | /auth/code | {"email":"test@example.com"} | 200 {"sent":true} | 422: Geçersiz e-posta; 429: Çok sık kod isteği; 503: E-posta servisi hatası | REQ-001 |
| POST | /auth/verify | {"email":"test@example.com","code":"1234"} | 200 {"token":"session_token"} | 401: Yanlış veya süresi dolmuş OTP; 422: Geçersiz veri; 429: Hesap geçici olarak kilitli | REQ-001 |
| GET | /auth/me | Authorization: Bearer token | 200 {"email":"test@example.com"} | 401: Giriş gerekli | REQ-001 |
| GET | /sports | Giriş gerekli değil | 200 {"sports":["football","basketball","running","swimming","triathlon"]} | - | REQ-002 |
| GET | /sports/{sport}/agenda | sport: triathlon | 200 {"sport":"triathlon","agenda":[{"day":"Pazartesi","training":"750 metre yüzme"},{"day":"Çarşamba","training":"20 km bisiklet"},{"day":"Pazar","training":"5 km koşu"}]} | 404: Spor branşı bulunamadı | REQ-002 |
| GET | /events | Giriş gerekli değil | 200 {"events":[]} | - | REQ-003 |
| POST | /events | Authorization: Bearer token + {"sport":"football","date":"2026-11-30","time":"15:00","location":"Bakırköy"} | 201 {"id":1,"sport":"football","date":"2026-11-30","time":"15:00","location":"Bakırköy"} | 401: Giriş gerekli; 422: Geçersiz veri | REQ-003 |
| POST | /chat | Authorization: Bearer token + {"message":"Koşu antrenmanı nasıl planlanır?"} | 200 {"answer":"..."} | 401: Giriş gerekli; 422: Geçersiz veri; 429: Günlük mesaj sınırı; 503: LLM servisi kullanılamıyor | REQ-009 |
| POST | /chat/report | Authorization: Bearer token + {"message":"...","answer":"...","reason":"..."} | 201 {"success":true,"report_id":1} | 401: Giriş gerekli; 422: Geçersiz veri | REQ-010 |

## Notes

- Spor branşları, antrenman ajandası ve etkinlik listesi misafir kullanıcılar tarafından görüntülenebilir.
- Etkinlik oluşturmak, chatbot kullanmak ve cevap bildirmek için giriş gereklidir.
- E-posta doğrulama kodu 4 hanelidir.
- Chatbot günlük mesaj sınırı 20'dir.
- Şu anda yalnızca triatlon branşı için antrenman ajandası bulunmaktadır.
- Diğer geçerli spor branşları boş ajanda döndürür.
- Etkinlikler ve chatbot bildirimleri sunucu belleğinde tutulur.

# Design — the title from PROPOSAL.md §1



<!--
IN THE LECTURE: the Components table, with at least four components.
BY SATURDAY: every functional `must` requirement is served by at least one component, and
the Architecture diagram is drawn in Mermaid.

A component is one part of your system with one job: the server's login, the server's
part for your main feature, the database, the e-mail sender, the web client, the mobile
client. Name each one as you will name it in your code.

Each row: the name, what it does in ONE sentence, and the REQ ids it serves, exactly as in
week02/requirements.json. A component that serves no requirement must have a reason to
exist; if it has none, it does not belong here.

WEAK:   | Backend | Does everything | REQ-001, REQ-002, REQ-003, REQ-004, REQ-005 |
STRONG: | Server: bookings | Saves a booking for a free slot of 30 to 120 minutes and refuses a busy one | REQ-002, REQ-003 |

The first row is the login that every project shares (REQ-001). Keep it; adjust the words.
Replace each [bracketed] row with one of yours, and add as many rows as you need.

Bu tablonun Türkçe açıklaması ASSIGNMENT_05_TR.md §1'dedir.
Delete this comment when you are done.
-->

## Components

| Component | What it does | REQ |
|---|---|---|
| server/auth.py | Kullanıcıların e-posta ile OTP kodu almasını ve şifresiz giriş yapmasını sağlar. | REQ-001 |
| server/schedule.py | Spor branşlarına göre etkinlik ajandasını yönetir. | REQ-002 |
| server/database.py | Kullanıcıların ve spor etkinliklerinin bilgilerini saklar. | REQ-001, REQ-002 |
| web/ | Kullanıcıların SportSync uygulamasına tarayıcı üzerinden erişmesini sağlar. | REQ-001, REQ-002 |
| mobile/ | Kullanıcıların SportSync uygulamasına telefon üzerinden erişmesini sağlar. | REQ-001, REQ-002 |
| server/events.py | Kullanıcıların branş, tarih, saat, konum ve yaş aralığı belirterek spor buluşması oluşturmasını ve etkinliklerin harita ile listede gösterilmesini sağlar. | REQ-003 |

## Architecture

<!-- By Saturday: your components, and an arrow for every "talks to". GitHub draws it.
     The two lines that begin with %% are an example: delete them and write your own. -->


```mermaid
flowchart TD
    A[Web ve Mobil Arayüz]
    B[Kimlik Dogrulama - Auth]
    C[Spor Ajandasi - Schedule]
    D[Etkinlik Yonetimi - Events]
    E[Veritabani - Database]

    A --> B
    A --> C
    A --> D
    B --> E
    C --> E
    D --> E
```


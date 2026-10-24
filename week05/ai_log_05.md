# Week 5 — AI log

> 
>
> **Write this file yourself, in your own words. Outside the Evidence block and the bold
> quotes described below, no assistant is used: not to write it, not to "improve" it, not
> even for the language. A log written by an assistant earns 0.** Your English or Turkish
> is not graded.
>
> **Bu dosyayı kendiniz, kendi cümlelerinizle yazın. Evidence bloğunun ve aşağıda anlatılan
> kalın alıntıların dışında asistan kullanılmaz: ne yazmak için, ne "düzeltmek" için, dil
> için bile. Asistana yazdırılmış bir günlük 0 puan alır.** İngilizceniz ya da Türkçeniz
> notlanmaz.
>
> Two kinds of words, as in Week 4. Yours are plain text: every word, the grammar too. The
> assistant's are **bold**, and only where they must come from it: a phrase, one sentence or
> one line of its code that you point at. Each bold phrase also stands, letter for letter,
> in the Evidence block, under `AI:`. Bold is for nothing else.
>
> İki tür söz var, 4. haftadaki gibi. Sizin sözleriniz düz yazıdır: her kelime, dil bilgisi de.
> Asistanın sözleri **kalındır** ve yalnızca asistandan gelmesi gereken yerde: işaret ettiğiniz
> bir ifade, tek bir cümle ya da kodundan tek bir satır. Her kalın ifade Evidence bloğunda,
> `AI:` altında, harfi harfine de bulunur. Kalın yazı başka hiçbir şey için kullanılmaz.
>
> **Worth 2 points, and a person reads it.** It is not graded on how much you used AI, but
> on whether you ran what the assistant gave you and looked at what really happened. Delete
> these quoted instructions before you commit.

<!--
THIS WEEK'S TASK — verify by running (AI_Doc5 §2). Short answers, one per heading.
1. Choose one route of server/ or one test of server/tests/ that the assistant wrote for you.
2. BEFORE you run it, write what you expect, with the test case id: "TC-001-02 must fail
   with 501 today, because the login is built in Week 6."
3. Run it yourself: python -m pytest, or the server and /docs, or curl. Copy the command and
   its output, untouched, into the Evidence block under TERMINAL:.
4. Say what you saw, and one line of the assistant's code that you changed or refused, and why.

WEAK:   "I asked ChatGPT for the login routes. They work."
STRONG: "Before running: TC-001-01 must fail with 501 until Week 6. pytest said
         1 failed, 1 passed, but the failure was assert 404 == 200, not 501: the
         assistant had written the path as **"/auth/send-code"**, while my api.md says
         /auth/code. I changed the path by hand; now the failure is assert 501 == 200,
         the right reason. It had also added **hashed_password: str** to the model, which
         REQ-001 forbids; I deleted the line."

Delete this comment when you are done.
-->

## The assistant, and the code I asked it for

[Which assistant; which route or which test; one sentence.]

## What I expected, written before I ran it

[With the test case id.]

## The command I ran, and what I saw

[The command as you typed it, and in your words what the output showed.]

## The line I changed or refused, and why

[One line of the assistant's code, what it did, and what you did about it.]

## Evidence — the exchange and the terminal output

```text
ME:
ChatGPT'den giriş yaparken e-postaya kod gönderilmesini kontrol etmek testi hazırlamak için yardım aldım.

AI:

Çıktını kontrol ettim. 💗 **Python ve FastAPI çalışıyor, ancak üçüncü test dosyaya eklenmemiş.**

Terminalde şu yazıyor:

collected 2 items

Yani hâlâ yalnızca 2 test var. İkisinin de `501` nedeniyle başarısız olması 5. hafta için beklediğimiz durum.

### Şimdi üçüncü testi ekleyelim

`server/tests/test_login.py` dosyasının **en altına** şu kodu ekle:

def test_TC_001_03_invalid_email():
    """REQ-001: Geçersiz e-posta reddedilmelidir."""
    response = client.post(
        "/auth/code",
        json={"email": "gecersiz-email"}
    )

    assert response.status_code == 422

`Ctrl + S` ile kaydet.

**Önemli:** Bu testin ID'si olan `TC-001-03`, gönderdiğin `week04/test_cases.json` dosyasında henüz tanımlı değil. Bu nedenle oraya da aynı ID ile geçersiz e-posta senaryosunu eklememiz gerekiyor.

Önce testi çalıştır:

py -3.12 -m pytest server/tests/test_login.py -v

Bu kez `collected 3 items` yazmasını bekliyoruz. İlk iki test `FAILED`, üçüncü test ise `PASSED` olmalı.

**Çıktıyı gönder.** Sonra `test_cases.json` eşleştirmesini tamamlayıp kontrol yapacağız ve değişiklikleri GitHub'a push edeceğiz.



TERMINAL:
py -3.12 -m pytest server/tests/test_login.py -v
(.venv) PS C:\Users\Excalibur\aiasd-project\aiasd-project> py -3.12 -m pytest server/tests/test_login.py -v
========================= test session starts ==========================
platform win32 -- Python 3.12.10, pytest-9.1.1, pluggy-1.7.0 -- C:\Users\Excalibur\AppData\Local\Python\pythoncore-3.12-64\python.exe
cachedir: .pytest_cache
rootdir: C:\Users\Excalibur\aiasd-project\aiasd-project
plugins: anyio-4.15.1
collected 4 items                                                       

server/tests/test_login.py::test_TC_001_01_login_code_request FAILED [ 25%]
server/tests/test_login.py::test_TC_001_02_login_verify FAILED    [ 50%]
server/tests/test_login.py::test_TC_006_01_health_check PASSED    [ 75%]
server/tests/test_login.py::test_TC_001_03_invalid_email PASSED   [100%]

=============================== FAILURES ===============================
__________________ test_TC_001_01_login_code_request ___________________

    def test_TC_001_01_login_code_request():
        """REQ-001: Kullanıcının OTP kodu istemesini test eder."""
        response = client.post(
            "/auth/code",
            json={"email": "test@example.com"}
        )
    
>       assert response.status_code == 200
E       assert 501 == 200
E        +  where 501 = <Response [501 Not Implemented]>.status_code

server\tests\test_login.py:15: AssertionError
_____________________ test_TC_001_02_login_verify ______________________

    def test_TC_001_02_login_verify():
        """REQ-001: OTP doğrulama testi."""
        response = client.post(
            "/auth/verify",
            json={
                "email": "test@example.com",
                "code": "123456"
            }
        )
    
>       assert response.status_code == 200
E       assert 501 == 200
E        +  where 501 = <Response [501 Not Implemented]>.status_code

server\tests\test_login.py:28: AssertionError
======================= short test summary info ========================
FAILED server/tests/test_login.py::test_TC_001_01_login_code_request - assert 501 == 200
FAILED server/tests/test_login.py::test_TC_001_02_login_verify - assert 501 == 200
===================== 2 failed, 2 passed in 0.95s ======================
```

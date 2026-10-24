# Week 5 — AI log



## The assistant, and the code I asked it for

E-postayla giriş kodu isteme işlemi henüz çalışmıyordu. Bu yüzden bu işlemi kontrol eden testin kodunu hazırlarken ChatGPT'den yardım aldım.

## What I expected, written before I ran it

Testi çalıştırmadan önce hata vermesini bekliyordum ama karşıma çıkan hatanın 501 olacağını düşünmemiştim. Testi çalıştırınca sistemin henüz tamamlanmadığını anladım.

## The command I ran, and what I saw

 Test hata verince önce hatanın nedenini ve arka plandaki sorunları araştırmaya başladım. Daha sonra kodda değişiklik yaptım ama yine çalışmayınca ChatGPT'den yardım aldım.

## The line I changed or refused, and why

ChatGPT'nin önerdiği test_TC_006_01_health_check testinin yanlış test numarasıyla yazıldığını fark ettim. Ödev kontrolünde de sorun çıkınca bu testi kaldırmaya karar verdim.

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

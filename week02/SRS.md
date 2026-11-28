# Software Requirements Specification — SportSync

## 1. Purpose and scope
SportSync; futbol, basketbol, koşu, yüzme ve triatlon sporcuları için branş bazlı antrenman ajandası sunan ve yerel spor buluşmaları organize eden mobil ve web platformudur. Sporcular mobil uygulamadan günlük antrenmanlarını takip eder, çevrelerindeki maç/koşu etkinliklerine katılır; organizatörler web veya mobilden etkinlik açıp katılım yoklaması yapar. Katılım taahhütlerine uyum ise IMDb benzeri bir "Güvenilirlik Puanı" ile izlenerek mazeretsiz gelmeyen profiller sistemde filtrelenir. SportSync bilinçli olarak halı saha/salon kiralama ödemesi almaz, canlı akıllı saat telemetrisi (anlık nabız, kadans, GPS harita çizimi) işlemez ve tıbbi diyetisyenlik tavsiyesi vermez.

## 2. Actors
* **Sporcu** — Mobil uygulamadan branş seçip antrenman ajandasını takip eden, spor buluşması arayan ve katılan kullanıcı.
* **Organizatör** — Web veya mobilden yeni spor buluşması oluşturan, davet gönderen ve etkinlik bitiminde katılım yoklamasını alan kullanıcı.
* **E-posta Servisi** — Şifresiz giriş sürecinde kullanıcıya 6 haneli tek kullanımlık doğrulama kodunu (OTP) ileten harici SMTP servisi.
* **Google Play Store** — Sporcuların mobil istemciyi indireceği halka açık mağaza.

## 3. Use cases

### UC1 — E-posta OTP ile Giriş Yapma
* **Actor:** Sporcu / Organizatör. **Requirements:** REQ-001, REQ-008.
* **Main flow:**
  1. Kullanıcı arayüzde e-posta adresini girer ve "Giriş Kodu Gönder" butonuna tıklar.
  2. Sistem e-posta servisi üzerinden 6 haneli tek kullanımlık kod (OTP) iletir.
  3. Kullanıcı 5 dakika içinde gelen kodu arayüze girer.
  4. Sunucu kodu doğrular, JWT oturum anahtarını oluşturur ve kullanıcıyı ana sayfaya yönlendirir.
* **What can go wrong:** Kod 3 kez hatalı girilirse veya 5 dakikalık geçerlilik süresi dolarsa kod iptal edilir ve sistem 15 dakika yeni istekleri kilitler.

### UC2 — Branş Seçimi ve Günlük Antrenman Ajandası Takibi
* **Actor:** Sporcu. **Requirements:** REQ-002, REQ-006.
* **Main flow:**
  1. Sporcu mobil uygulamadan ilgilendiği spor dalını (ör. Koşu, Yüzme, Futbol) seçer.
  2. Sistem o branşa ait haftalık ve günlük antrenman ajandasını ekrana getirir.
  3. Sporcu bugünün antrenmanını yaptığında "Tamamlandı" seçeneğine basar.
  4. Durum sunucuda güncellenir ve kullanıcının haftalık gelişim yüzdesi 2 saniye içinde artırılır.
* **What can go wrong:** Cihazda geçici internet kesintisi olursa tamamlanma durumu yerel belleğe yazılır, ilk bağlantıda sunucuya senkronize edilir.

### UC3 — Spor Buluşması Oluşturma ve Davet Etme
* **Actor:** Organizatör. **Requirements:** REQ-003.
* **Main flow:**
  1. Organizatör arayüzde "Yeni Etkinlik" formunu açar.
  2. Branş, tarih, saat, konum ve hedef yaş aralığını belirler.
  3. "Etkinliği Yayınla" butonuna tıklar.
  4. Sunucu etkinliği kaydeder; etkinlik yerel harita ve liste ekranında diğer sporcuların katılımına açılır.
* **What can go wrong:** Konum veya tarih/saat alanı boş bırakıldığında form kaydedilmez ve eksik alanların altında uyarı görüntülenir.

### UC4 — Katılım Yoklaması Alma ve Güvenilirlik Puanı Güncelleme
* **Actor:** Organizatör. **Requirements:** REQ-004, REQ-005.
* **Main flow:**
  1. Organizatör tamamlanan etkinliğin detayından "Yoklama Al" ekranını açar.
  2. Buluşmaya gelen ve mazeretsiz gelmeyen katılımcıları işaretler.
  3. "Yoklamayı Onayla" butonuna basar.
  4. Sunucu yoklamayı kaydeder ve mazeretsiz gelmeyen katılımcıların güvenilirlik puanından 1 puan düşerek profillerine yansıtır.
* **What can go wrong:** Katılımcı etkinlik saatinden en az 2 saat önce sistem üzerinden mazeret bildirip çekilmişse puan düşüşü uygulanmaz.

### UC5 — Spor Asistanı
* **Actor:** Sporcu.
* **Requirements:** REQ-009.
* **Main flow:**
  1.Kullanıcı hangi ekranı açıyor?
  2.Chatbota ne soruyor?
  3.Yazdığı soruyu nasıl gönderiyor?
  4.Ekranda ne görüyor?
* **What can go wrong:** ...

### UC6 — Chatbot Cevabını Bildirme
* **Actor:** Sporcu.
* **Requirements:** REQ-010.
* **Main flow:**
  1.Kullanıcı hangi cevabı görüyor?
  2.Hangi butona basıyor?
  3.Sunucuya hangi bilgiler gönderiliyor?
  4.Kullanıcı hangi onay mesajını görüyor?
* **What can go wrong:** Kullanıcının oturumu açık değilse ne oluyor?

```mermaid
flowchart LR
    O[Organizatör]
    S[Sporcu]
    subgraph SYS[SportSync Platformu]
        UC1([UC1: E-posta OTP ile Giriş Yapma])
        UC2([UC2: Branş Seçimi ve Ajanda Takibi])
        UC3([UC3: Spor Buluşması Oluşturma])
        UC4([UC4: Yoklama Alma ve Puan Güncelleme])
    end
    O --- UC1
    O --- UC3
    O --- UC4
    S --- UC1
    S --- UC2
    S --- UC3
    UC1 --- EM[E-posta Servisi]
```
## 4. Functional requirements
REQ-001 — Kullanıcı sisteme e-posta adresine gönderilen 6 haneli tek kullanımlık doğrulama kodu (OTP) ile şifresiz giriş yapar. — must — UC1

Acceptance: Kullanıcıya iletilen kod 5 dakika içinde girildiğinde oturum açılır; 3 hatalı denemede sistem 15 dakika kilitlenir.

REQ-002 — Sporcu ilgilendiği spor branşını seçerek gün gün antrenman planını ve ajandasını görüntüler, tamamlanan günleri işaretler. — must — UC2

Acceptance: Branş seçildiğinde antrenman takvimi listelenir; tamamlandı butonuna basıldığında durum 2 saniyede güncellenir.

REQ-003 — Organizatör branş, tarih, saat, konum ve yaş aralığı belirterek yeni bir spor buluşması etkinliği oluşturur. — must — UC3

Acceptance: Tüm zorunlu alanlar doldurulup yayınlandığında etkinlik arama listesinde anında görünür hale gelir.

REQ-004 — Organizatör buluşma sonrasında katılımcıların yoklamasını alarak mazeretsiz gelmeyen kişileri sisteme işler. — should — UC4

Acceptance: Yoklama ekranında mazeretsiz gelmeyenler seçilip onaylandığında yoklama veritabanına zaman damgasıyla kaydedilir.

REQ-005 — Sistem, etkinliğe mazeretsiz katılmayan kullanıcının güvenilirlik puanını düşürür ve profilinde gösterir. — should — UC4

Acceptance: Yoklama onaylandığı anda gelmeyen kullanıcının güven puanı 1 puan düşürülür ve profil sayfasında anında güncellenir.

## 5. Non-functional requirements
REQ-006 — Mobil uygulama, en az 360x640 piksel çözünürlüğe sahip telefon ekranlarında yatay kaydırma gerektirmeden dikey eksende tam uyumlu çalışır. — must — UC2

Acceptance: Mobil test cihazlarında arayüz bileşenleri taşma yapmaz, ajanda ve form butonları dokunmatik kontrollerle rahatça kullanılır.

REQ-007 — Sunucu REST API uç noktaları, eşzamanlı 50 etkinlik sorgusu altında ortalama 500 milisaniyenin altında yanıt verir. — should

Acceptance: Yapılan 50 eşzamanlı konum ve branş filtreleme testinde p95 yanıt süresi 500 ms sınırını aşmaz ve %0 hata oranı elde edilir.

REQ-008 — Kullanıcı OTP kodları ve oturum anahtarları (JWT) veritabanında düz metin tutulmaz, SHA-256 tabanlı güvenli algoritmalarla korunur. — must — UC1

Acceptance: Veritabanı ve ağ trafiği incelendiğinde oturum belirteçleri ve OTP kodları düz metin olarak izlenemez.

## 6. Constraints and assumptions
Mobil uygulama Google Play Store üzerinden Android platformu için yayınlanacaktır (hedef Android 10+).

Web istemcisi modern masaüstü tarayıcılarda (Chrome, Edge, Firefox) çalışacak şekilde geliştirilir.

Sunucu katmanı Python FastAPI altyapısıyla çalışır; veri tabanı olarak PostgreSQL kullanılır.

Kullanıcıların aktif internet bağlantısı ve geçerli bir e-posta adresine sahip olduğu varsayılır.
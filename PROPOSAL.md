# Project Proposal
AI-Assisted Software Development · Atlas University · Fall 2026–2027

| Student | 240501303 · Ömer Yusuf Ateş |
| **Section** | tr |
| **Project** | SportSync — Çok Branşlı Spor Ajandası ve Güvenilirlik Puanlı Buluşma Platformu |

---

## Part A — What you will build (Week 2)

### 1. Title (about 80 characters)
SportSync — Çok Branşlı Spor Ajandası ve Güvenilirlik Puanlı Buluşma Platformu

### 2. One-paragraph summary (about 400 characters)
SportSync; futbol, basketbol, koşu, yüzme ve triatlon sporcuları için branş bazlı antrenman ajandası sunan ve spor buluşmaları organize eden bir platformdur. Sporcular mobil uygulamadan günlük antrenmanlarını takip eder ve çevrelerindeki maç/antrenman etkinliklerine katılır. Katılım taahhütlerine uyum ise güvenilirlik puanıyla izlenerek mazeretsiz gelmeyen profiller sistemde filtrelenir.

### 3. Problem (about 600 characters)
Amatör sporcular ve takım sporu yapanlar, seviye ve yaşlarına uygun spor partneri veya maç yapacak eksik oyuncu bulmakta zorlanmaktadır. WhatsApp gruplarında yürütülen organizasyonlarda gün ve saat planlaması karmaşaya dönüşmekte; en büyük problem olan son dakika mazeretsiz etkinliğe katılmama ("ekme") durumu engellenememektedir. Randevusuna gelmeyen 1 kişi yüzünden halı saha maçları iptal olmakta veya antrenman partnerinin zamanı boşa gitmektedir. Mevcut fitness uygulamaları kişisel takiple sınırlı kalırken, sosyal platformlarda kullanıcıların sözünde durma güvenilirliğini ölçen bir denetim bulunmamaktadır.

### 4. Solution (about 600 characters)
Kullanıcı e-posta OTP ile giriş yapar; koşu, yüzme veya futbol gibi branşını seçerek gün gün gelişim ajandasına erişir. Sporcular konum, branş ve yaş filtresiyle etkinlik oluşturup spor arkadaşı davet edebilir. Etkinlik bitiminde kaptan yoklama yapar; etkinliğe mazeretsiz gelmeyenlerin IMDb benzeri "Güvenilirlik Puanı" düşürülür, sözünde duranlarınki artar. Düşük puanlılar güven vermediği için topluluk tarafından elenir. SportSync bilinçli olarak halı saha/salon kiralama ödemesi almaz, canlı akıllı saat telemetrisi (anlık nabız, kadans) işlemez ve tıbbi diyetisyenlik tavsiyesi vermez.

### 5. How it works (about 600 characters + one diagram)
Kullanıcılar e-postalarına gelen tek kullanımlık kod (OTP) ile şifresiz oturum açar. Sporcular mobil uygulamadan branş seçip antrenman ajandasını tamamlar veya harita/liste üzerinden yerel spor buluşmalarına katılım talebi gönderir. Organizatörler web veya mobilden etkinlik detaylarını (branş, konum, yaş aralığı) yönetir ve maç sonrası katılım yoklamasını işler. Python FastAPI sunucusu iş mantığını ve puanlama algoritmasını yönetir; kullanıcı profilleri, ajanda takvimleri, etkinlikler ve güven puanları ilişkisel PostgreSQL veritabanında saklanır.The system consists of three parts: a mobile application, a web interface, and a server API.

```mermaid
flowchart LR
    U[Kullanıcı: Sporcu / Organizatör] -->|OTP ile giriş, ajanda takibi & etkinlik katılımı| SYS[SportSync Platformu<br/>Mobil, Web, Python FastAPI & PostgreSQL]
    SYS -->|tek kullanımlık giriş kodu iletir| MAIL[E-posta / SMTP Servisi]
    SYS -.->|mobil uygulama yayınlanır| STORE[Google Play Store]
```
### 6. Technologies (about 300 characters)
Mobil: Flutter (Dart) — Android 10+ hedefli sporcu arayüzü ve ajanda

Web: React / Next.js — Organizatör ve profil yönetim paneli

Sunucu: Python (FastAPI) — RESTful API, eşleşme ve güvenilirlik puan motoru

Veri Tabanı: PostgreSQL — Kullanıcı, etkinlik, ajanda ve puan geçmişi saklama

Dış Servis: SMTP E-posta Servisi — Giriş doğrulaması için OTP iletimi

### 7. Success criteria (about 400 characters)
1 kullanıcı, e-posta OTP kodunu talep ettikten sonra en geç 60 saniye içinde sisteme başarıyla giriş yapabilmelidir.

1 organizatör; branş, konum ve tarih belirterek 90 saniyeden kısa sürede yeni bir spor buluşması oluşturabilmelidir.

Yoklama sonrası gelmediği işaretlenen kullanıcının güvenilirlik puanı sistem tarafından 3 saniye içinde düşürülmeli ve profilinde güncellenmelidir.S

### 8. Market and target users (about 500 characters)
SportSync'in hedef kitlesi amatör sporcular, üniversite öğrencileri, halı saha takımları ve düzenli antrenman arkadaşı arayan kişilerdir. Özellikle İstanbul gibi büyük şehirlerde uygun takım veya spor partneri bulmakta zorlanan kullanıcıları hedefliyorum.

### 9. Competitors (about 500 characters)
Strava, spor aktivitelerinin takibi ve sporcuların etkileşimi için kullanılır. Meetup etkinlik düzenlemeyi kolaylaştırır. WhatsApp grupları ise amatör spor organizasyonlarında kullanılır. Ancak bu çözümler katılımcıların etkinliğe gelme güvenilirliğini SportSync'te planlanan şekilde değerlendirmez.

### 10. Comparison and your advantage (about 500 characters)
SportSync, branşa göre etkinlik oluşturmayı, antrenman ajandasını ve katılım güvenilirliğini tek platformda birleştirmeyi hedefler.

| Ölçüt | SportSync | Strava | Meetup |
|---|---|---|---|
| Spor ajandası | Var | Aktivite takibi | Yok |
| Spor buluşması | Var | Sınırlı | Var |
| Katılım güvenilirliği | Planlanıyor | Yok | Yok |

### 11. Commercial potential (about 400 characters)
SportSync başlangıçta ücretsiz sunulacaktır. İleride spor tesisleriyle iş birlikleri, sponsorlu etkinlikler ve premium organizatör özellikleri değerlendirilebilir. Öncelikli hedefim kullanıcıların uygulamayı düzenli kullanmasını sağlamaktır.

### 12. Technical risks and how you will manage them (about 600 characters)
1. Yanlış yoklama yapılması: Kullanıcıların güvenilirlik puanları haksız etkilenebilir. Çözümüm katılım kayıtlarını saklamak, yedek planım ise itirazları manuel incelemektir.
2. OTP doğrulama sorunları: Giriş kodu gecikebilir. Çözümüm yeniden gönderme ve süre kontrolü, yedek planım farklı e-posta sağlayıcısı kullanmaktır.
3. Eş zamanlı kayıt: Etkinlik kapasitesi aşılabilir. Çözümüm sunucu tarafında kapasite kontrolü, yedek planım bekleme listesi oluşturmaktır.

Seçtiğim mağaza Apple App Store'dur. Apple Developer Program yıllık 99 USD'dir. Uygulama incelemesi ve TestFlight test süreci için ayrıca zaman ayıracağım.


## Change log
- 2026-10-17 | TC-002-02 |  Branş seçilmeden ajandaya geçilmeye çalışıldığında ne olacağını kontrol eden test ekledim.

- 2026-10-17 | TC-003-02 | Etkinlik oluştururken seçilen yaş aralığının sonuç ekranında doğru gösterilip gösterilmediğini kontrol eden test ekledim.

- 2026-10-17 | §12 | Google Play'i başvuru sürecinin daha kolay olacağını düşündüğün için ilk mağaza olarak seçtim.Apple cihaz da kullandığın için SportSync'i iPhone'unda da kullanmak istiyorum.İleride Apple App Store'da da yayımlamayı planlıyorum.
- 2026-10-17 | §12 | Uygulama mağazasını Google Play'den Apple App Store'a değiştirdim. Apple Developer Program başvurusunu yaptım.
- 2026-11-18 | REQ-009 | SportSync'e spor asistanı ekleme kararı.Antrenman sorularına yardımcı olması. Günlük 20 mesaj sınırı.
- 2026-11-28 | REQ-009, TC-009-02, TC-009-03, TC-009-04, TC-009-05 | Chatbot için model bağlantısı eklendi. Günlük 20 mesaj sınırı uygulandı. Dört otomatik test yazıldı ve başarılı oldu
- 2026-11-28 | REQ-010, TC-010-01, POST /chat/report | Chatbot ekranına Bildir butonu eklendi. Bildirimleri almak için /chat/report API adresi oluşturuldu. Chatbot cevabının ve bildirim nedeninin kaydedilmesi sağlandı.
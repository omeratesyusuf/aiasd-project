# Project report / Proje raporu

<!--
Write the report in the language of your section, 800 to 1,500 words (ASSIGNMENT_11 §5.6). Every number and date
must match the records in your repository. You must write parts 7 and 8 yourself, without any AI help.

Raporu şubenin dilinde yaz, 800–1.500 kelime (ASSIGNMENT_11 §5.6). Her sayı ve tarih repo'ndaki kayıtlarla
uyuşmalıdır. 7. ve 8. bölümleri yapay zeka yardımı olmadan kendin yazmalısın.

Delete the comments when you are done. / Bitirince yorumları sil.
-->

## 1. The product

SportSync, amatör sporcuların antrenmanlarını planlamalarını ve spor etkinlikleri düzenlemelerini kolaylaştırmak amacıyla geliştirdiğim bir mobil ve web uygulamasıdır. Uygulamam futbol, basketbol, koşu, yüzme ve triatlon olmak üzere beş farklı spor branşını desteklemektedir.

Projeyi geliştirmemdeki temel amaç, sporcuların uygun antrenman arkadaşı bulmakta ve spor organizasyonlarını planlamakta yaşadığı zorlukları azaltmaktır. Kullanıcılar ilgilendikleri spor branşına ait haftalık antrenman programlarını görüntüleyebilir, tarih, saat, konum ve yaş aralığı belirterek etkinlik oluşturabilirler. Ayrıca SportSync AI üzerinden sporla ilgili sorularına yapay zekâ destekli cevaplar alabilirler.

Uygulamanın hedef kitlesi amatör sporcular, üniversite öğrencileri, halı saha takımları ve düzenli spor yapmak isteyen kişilerdir. SportSync ücretsiz olarak Apple App Store üzerinden sunulmaktadır.

**App Store:** https://apps.apple.com/tr/app/id6829167784
## 2. The requirements


SportSync uygulamasını geliştirirken önceliğimi temel gereksinimlerin çalışmasına verdim. E-posta ile doğrulama kodu kullanarak giriş yapma (REQ-001), haftalık antrenman ajandasını görüntüleme (REQ-002) ve spor etkinliği oluşturma (REQ-003) özelliklerini geliştirdim.

Uygulamanın mobil ekranlara uyumlu olması (REQ-006) için arayüz düzenlemeleri yaptım. Güvenlik kapsamında doğrulama kodu, oturum kontrolü ve HTTPS bağlantısı kullandım. Ancak hedeflenen performans değerlerini (REQ-007) kapsamlı olarak doğrulamadım.

SportSync AI özelliğini (REQ-009) geliştirerek kullanıcıların sporla ilgili sorularına cevap almasını sağladım. Günlük mesaj sınırını 20 olarak belirledim. Kullanıcıların yapay zekâ cevaplarını bildirebilmesi için bildirim özelliğini (REQ-010) ekledim.

Geliştirme sürecinde bazı değişiklikler yaptım. Harita kullanmak yerine etkinliklerin konum bilgilerini liste üzerinden göstermeyi tercih ettim. Google Play yerine Apple App Store üzerinden yayınlama kararı aldım. Brevo hesabının onaylanmaması nedeniyle Mailjet servisine geçtim.

Katılım takibi (REQ-004) ve güvenilirlik puanı (REQ-005) özelliklerini tamamlayamadım. Ücretli servis kullanmadan mevcut temel özelliklerin çalışmasına öncelik verdim.
## 3. The architecture

SportSync uygulamasının mobil tarafını React Native ve Expo, web tarafını ise HTML, CSS ve JavaScript kullanarak geliştirdim. Sunucu tarafında Python ve FastAPI teknolojilerini kullandım. Mobil ve web uygulamalarının aynı sunucuya bağlanmasını sağladım.

Sunucuyu Render üzerinde yayınladım. Başlangıçta verileri geçici olarak RAM üzerinde saklıyordum. Sunucu yeniden başlatıldığında verilerin kaybolmasını önlemek amacıyla Neon PostgreSQL veritabanına geçtim.

Yapay zekâ asistanı için Google Gemini API kullandım. Kullanıcıların sporla ilgili soruları sunucu üzerinden yapay zekâ servisine iletilmektedir. E-posta doğrulaması için başlangıçta Brevo kullandım ancak hesap onay sürecinde yaşadığım sorunlar nedeniyle Mailjet servisine geçtim.

Projenin sürüm kontrolünü GitHub üzerinden gerçekleştirdim. Mobil uygulamanın iOS sürümlerini Expo EAS kullanarak oluşturdum ve Apple App Store Connect üzerinden yayınlama işlemlerini yürüttüm.

### Deployment diyagramı

```mermaid
flowchart TD
    A["iOS - React Native / Expo"] --> C["Render - FastAPI"]
    B["Web - HTML / CSS / JavaScript"] --> C
    C --> D["Neon PostgreSQL"]
    C --> E["Google Gemini API"]
    C --> F["Mailjet"]
```

Mobil ve web istemcileri aynı sunucu ve veritabanını kullanmaktadır. Böylece iki platform arasında etkinlik bilgilerinin paylaşılması sağlanmaktadır.

## 4. The tests


SportSync uygulamasının geliştirme sürecinde giriş işlemleri, antrenman ajandası, etkinlik oluşturma, yaş aralığı kontrolü, yapay zekâ cevapları ve bildirim işlemleri için test senaryoları oluşturdum.

Dokuzuncu haftada SportSync 1.0.0 (Build 7) sürümünü TestFlight üzerinden test ettim. Brevo servisinde HTTP 403 hatasıyla karşılaştım. Apple inceleme sürecindeki gecikmeler nedeniyle bağımsız beta testlerini planladığım şekilde tamamlayamadım.

Geliştirme sürecinde e-posta doğrulama, tekrarlanan etkinlikler, Türkçe karakterler, antrenman ajandası ve yapay zekâ cevaplarının görüntülenmesiyle ilgili sorunları ele aldım. Brevo yerine Mailjet kullanarak e-posta servisini değiştirdim.

19 Aralık 2026 tarihinde gerçekleştirdiğim son otomatik test çalıştırmasında 49 testin tamamı başarılı oldu. Başarısız test sayısı sıfır, test süresi 1,97 saniye ve kod kapsamı %60 olarak ölçüldü. Bu ölçüm RAM tabanlı test ortamında gerçekleştirildiğinden veritabanı işlemlerinin tamamını kapsamamaktadır.

Testler sayesinde uygulamadaki sorunları belirleyerek gerekli düzeltmeleri yaptım. Bununla birlikte dokuzuncu haftanın beta test kayıtları eksik kaldı.## 5. The user acceptance

## 5. The user acceptance

SportSync uygulamasının kullanıcılar tarafından kullanılabilirliğini değerlendirmek amacıyla kullanıcı kabul testleri gerçekleştirdim. Testlerde SportSync 1.0.0 sürümünün Build 8 ve Build 9 versiyonları kullanıldı.

UAT kayıtlarında dört katılımcı satırı ve altı farklı test senaryosu bulunmaktadır. Toplam 12 senaryo çalıştırması başarıyla tamamlandı. Başarısız veya yardım gerektiren bir çalıştırma kaydedilmedi.

| Gereksinim | Karar |
|---|---|
| REQ-001 – Giriş işlemleri | Kabul edildi |
| REQ-002 – Antrenman ajandası | Kabul edildi |
| REQ-003 – Etkinlik oluşturma | Kabul edildi |
| REQ-009 – Yapay zekâ asistanı | Kabul edildi |
| REQ-010 – Yapay zekâ cevabını bildirme | Kabul edildi |

Test sürecinde SportSync AI düğmesi ve Gemini bağlantısıyla ilgili geliştirmeler yaptım. Kullanıcı kabul testlerinden sonra uygulamayı geliştirmeye devam ettim ve sonraki sürümlerde tespit edilen sorunları düzelttim.

Bu kullanıcı kabul testi sonuçları ilgili test sürümlerine aittir. Daha sonra yayınlanan sürümlerin otomatik test sonuçları ayrı olarak değerlendirilmiştir.

## 6. The store

Projenin başlangıcında Google Play üzerinden yayın yapmayı planladım. Ancak 17 Ekim 2026 tarihinde Apple App Store üzerinden devam etme kararı aldım (S0).

- **S1 – 17 Ekim 2026:** Apple geliştirici hesabı başvuru sürecini kaydettim.
- **S2 – 31 Ekim 2026:** App Store Connect üzerinde SportSync uygulamasını oluşturdum.
- **S3 – 21 Kasım 2026:** SportSync 1.0.0 (Build 2) sürümünü TestFlight üzerinden test kanalına yükledim.
- **S4 – 28 Kasım 2026:** SportSync 1.0.0 (Build 7) sürümünü beta test aşamasına getirdim.
- **S5 – 16 Aralık 2026:** SportSync 1.0.1 (Build 13) sürümü Apple tarafından onaylandı.
- **S6 – 16 Aralık 2026:** SportSync 1.0.1 sürümü App Store üzerinden indirilebilir hale geldi.

Yayınlama sürecinde Apple incelemeleri, uygulama retleri ve e-posta servisindeki onay sorunları nedeniyle gecikmeler yaşadım. Tespit edilen sorunları düzelterek yeni sürümler oluşturdum.

19 Aralık 2026 tarihinde öğretim üyesinin geri bildirimleri doğrultusunda SportSync 1.0.2 (Build 14) sürümünü hazırladım ve App Store Connect'e yükledim. Bu sürüm 19 Aralık 2026 tarihinde Apple tarafından onaylandı ve App Store üzerinden yayınlandı.

**App Store bağlantısı:** https://apps.apple.com/tr/app/id6829167784##
 
7. My use of AI assistants

Proje geliştirme sürecinde yapay zekâ ile fikir alışverişinde bulundum ve karşılaştığım bazı hataların tespit edilmesi ve düzeltilmesi konusunda destek aldım.

## 8. What I learned

Bir projenin baştan sona hangi gereksinimlere sahip olduğunu, geliştirme aşamalarını ve bu aşamalarda nasıl ilerlemem gerektiğini öğrendim. Ayrıca proje planlama, problem çözme ve yazılım geliştirme süreçleri konusunda bilgi ve deneyim kazandım.
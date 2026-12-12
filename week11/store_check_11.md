# Week 11 — Store pre-review

<!--
Fill in §A, §B and §C in the lecture (ASSIGNMENT_11 §4.2, §4.3, §4.5) and §D by Saturday (§5.1).
§A: try every item on your own phone, with your app installed from your store's test track. No assistant does this
for you. §B: the assistant's answer is pasted word for word; your checks are yours.
Short, plain sentences are enough; your English or Turkish will not be graded. Never write an e-mail address.

§A, §B ve §C'yi derste (ASSIGNMENT_11 §4.2, §4.3, §4.5), §D'yi Cumartesi'ye kadar (§5.1) doldur.
§A: her maddeyi kendi telefonunda, mağazanın test kanalından kurulmuş uygulamanla dene. Bunu senin yerine bir asistan
yapmaz. §B: asistanın cevabı kelimesi kelimesine yapıştırılır; kontrollerin senindir.
Kısa ve sade cümleler yeterli; İngilizcen ya da Türkçen notlandırılmayacak. Asla bir e-posta adresi yazma.

Delete the comments when you are done. / Bitirince yorumları sil.
-->

Store: App Store<!-- Google Play / App Store / AppGallery / Galaxy Store -->
Version tested: 1.0.0 (9) <!-- e.g. 1.0.3 (5) -->
Phone: İphone 17 Pro <!-- brand and model -->

## A. The checklist

<!-- Result: ok / problem / n/a. Note: one sentence on what you tried and what you saw. -->

| # | Item | Result | Note |
|---|---|---|---|
| 1 | Launch and completeness | ok | Uygulama sorunsuz açılıyor. Ana ekran ve spor branşları düzgün çalışıyor, herhangi bir boş ekranla karşılaşmadım. |
| 2 | Review account (Demo, console) | ok | Demo butonu sorunsuz çalışıyor. App Store Connect'teki inceleme hesabında da herhangi bir sorun bulunmuyor. |
| 3 | Account deletion | problem | Uygulamada hesap silme özelliği bulunmuyor, yalnızca çıkış yapma seçeneği mevcut. |
| 4 | Privacy policy (store page and app) |problem  | Gizlilik politikası bağlantısı App Store Connect'te mevcut ancak uygulama içerisinde bulunmuyor. |
| 5 | Data sent to AI (disclosure and permission) | problem | Yapay zekâya veri gönderilmeden önce kullanıcıya bilgilendirme yapılmıyor ve onay alınmıyor. |
| 6 | Reporting AI content | ok | Yapay zekâ cevaplarını bildirme özelliği mevcut ve sorunsuz çalışıyor. |
| 7 | Privacy forms | ok | App Store Connect'teki gizlilik beyanlarını kontrol ettim ve uygulamanın topladığı verilerle uyumlu buldum. |
| 8 | Store page (and Turkey) | ok | Mağaza açıklaması ve ekran görüntüleri uygulamayla uyumlu, Türkiye yayın için seçili durumda. |
| 9 | Permissions | ok | Uygulama herhangi bir cihaz erişim izni talep etmiyor. |
| 10 | Technical condition | n/a | Uygulama yalnızca App Store için yayınlanacağından bu teknik koşullar geçerli değildir. |

## B. The critical reviewer

### B.1 What I asked
SportSync, kullanıcıların spor planları oluşturabildiği, spor etkinliklerine katılabildiği ve yapay zekâ destekli chatbot kullanabildiği bir iOS uygulamasıdır. App Store'a 1.0.0 (9) sürümü gönderilmiştir. Uygulamayı reddetmek isteyen eleştirel bir Apple App Store inceleme uzmanı gibi davran. Uygulamayı ve mağaza bilgilerini değerlendirerek en güçlü üç ret nedenini numaralandırarak belirt.
<!-- Your prompt, in short. / İstemin, kısaca. -->

### B.2 The assistant's three reasons, word for word
Hesap silme özelliğinin bulunmaması (Guideline 5.1.1(v)): SportSync, kullanıcıların hesap oluşturarak giriş yapmasına izin vermektedir ancak uygulama içerisinde hesap silme özelliği bulunmamaktadır. Yalnızca çıkış yapma seçeneğinin sunulması Apple'ın hesap silme gerekliliğini karşılamaz. Bu nedenle uygulama reddedilebilir.
Yapay zekâ hizmetine veri aktarımında kullanıcı onayının alınmaması (Guideline 5.1.2(i)): SportSync, chatbot işlevi için kullanıcı mesajlarını Google Gemini hizmetine göndermektedir. Kullanıcılara kişisel verilerinin üçüncü taraf yapay zekâ hizmetine aktarılabileceği açıklanmıyorsa ve önceden açık izin alınmıyorsa bu durum Apple'ın veri gizliliği kurallarına aykırılık oluşturabilir.
Kullanıcı tarafından oluşturulan içeriklerin denetlenmesindeki olası eksiklikler (Guideline 1.2): SportSync, kullanıcıların spor etkinlikleri oluşturmasına ve bunları diğer kullanıcılarla paylaşmasına izin vermektedir. Uygunsuz etkinliklerin filtrelenmesi, bildirilmesi ve kötüye kullanımda bulunan kullanıcıların engellenmesi için yeterli mekanizmalar bulunmuyorsa uygulama güvenlik gerekçesiyle reddedilebilir. Chatbot cevaplarını bildirme özelliği tek başına bu gereklilikleri karşılamayabilir.
<!-- Paste the answer here. / Cevabı buraya yapıştır. -->

### B.3 My checks

<!--
For each reason: the link of the store's guideline page that you read, and what you found there.
Then: which reason you ANSWERED (how you fixed it, or why it is not a problem) and which reason is WRONG (your evidence).

Her neden için: okuduğun kural sayfasının linki ve orada ne bulduğun.
Sonra: hangi nedeni YANITLADIN (nasıl düzelttin ya da neden sorun değil) ve hangi neden YANLIŞ (kanıtın).
-->

| Reason | The guideline page I read (link) | What I found |
|---|---|---|
| 1 | https://developer.apple.com/app-store/review/guidelines/ | Hesap oluşturmayı destekleyen uygulamalarda uygulama içerisinden hesap silme imkânı sunulmalıdır. |
| 2 | https://developer.apple.com/app-store/review/guidelines/ | Kişisel veriler üçüncü taraf yapay zekâ hizmetleriyle paylaşılmadan önce kullanıcı bilgilendirilmeli ve açık onayı alınmalıdır. |
| 3 | https://developer.apple.com/app-store/review/guidelines/ | Kullanıcıların içerik oluşturabildiği uygulamalarda uygunsuz içerikleri filtreleme, bildirme, kötüye kullanımda bulunan kullanıcıları engelleme ve geliştiriciye ulaşma imkânı bulunmalıdır. |

Answered: Hesap silme özelliği eklendi. Sunucu testleri başarılı oldu (39/39). Yeni build henüz App Store'a gönderilmedi.

Wrong: Üç gerekçenin de mevcut sürümde geçerli olduğu değerlendirildi. Yanlış olduğunu kanıtlayabildiğimiz bir gerekçe bulunamadı.

## C. The host

<!--
Read every end date on the host's own page, never from an assistant. Write the link and the day you checked it.
Her bitiş tarihini host'un kendi sayfasında oku, asla bir asistandan alma. Linki ve kontrol ettiğin günü yaz.
-->

| Part | Host | Plan | Ends on | Where I read it (link) | Checked on |
|---|---|---|---|---|---|
| Server | Render | Free | Belirli bir bitiş tarihi yok | https://render.com/docs/free | 2026-12-09 |
| Database | No separate database | In-memory storage | n/a | server/events.py, server/chat.py | 2026-12-09 |

Data after a restart: lost — Render sunucusunu yeniden başlattıktan sonra oluşturduğum etkinliğin artık listede görünmediğini gözlemledim. <!-- kept / lost (what you did) -->

## D. Decisions (by Saturday)

<!--
One row for every finding: from the checklist (A3), the critical reviewer (B2), or a classmate (issue #).
Decision: fixed / not fixed. If fixed: the version of the new build and the number of your issue. If not fixed: why.

Her bulgu için bir satır: kontrol listesinden (A3), eleştirel gözden geçirenden (B2) ya da bir sınıf arkadaşından (issue #).
Decision: fixed / not fixed. Düzelttiysen: yeni build'in sürümü ve issue'nun numarası. Düzeltmediysen: neden.
-->

| Finding | Source | Decision | New version / issue, or why not |
|---|---|---|---|
| Hesap silme eksikliği | A3 | fixed | 1.0.0 (10), #26 |
| Gizlilik politikası eksikliği | A4 | fixed | 1.0.0 (10), #26 |
| Yapay zekâ kullanım onayı | A5 | fixed | 1.0.0 (10), #26 |
| Hesap silme gerekliliği | B2 - Reason 1 | fixed | 1.0.0 (10), #26 |
| Yapay zekâ veri aktarımı | B2 - Reason 2 | fixed | 1.0.0 (10), #26 |
| İçerik denetimi | B2 - Reason 3 | fixed | 1.0.0 (10), #26 |
| Türkçe karakter sorunu | Issue #20 | fixed | 1.0.0 (10), #26 |
| Harita görünümü eksikliği | Issue #22 | not fixed | Gerek olduğunu düşünmedim |

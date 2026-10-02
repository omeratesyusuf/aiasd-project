# Week 2 — AI log

### What I used AI for
PROPOSAL.md belgemin §3 (Problem) ve §4 (Çözüm) bölümlerini alarak iki farklı yapay zekâ asistanına (ChatGPT ve Claude) aynı istemi (prompt) verdim: "Aşağıdaki problem ve çözüm açıklamasına dayanarak projem (SportSync) için 5 işlevsel, 3 işlevsel olmayan toplam 8 yazılım gereksinimi üret. Her birine must/should/could önceliği ve somut bir kabul ölçütü (acceptance criterion) ekle."

### What it got right
Her iki asistan da mobil arayüzün ekran boyutlarına uyumlu olması (REQ-006), e-posta OTP ile güvenli giriş yapılması (REQ-001) ve sporcuların branş seçerek gün gün antrenman ajandasını takip etmesi (REQ-002) kısımlarını doğru kurguladı. Antrenmanların tamamlandı olarak işaretlenmesi mantığını koruyarak gereksinim listeme dahil ettim.

### What it got wrong, or what I had to correct
ChatGPT, halı saha ve spor salonu kiralama süreçleri için sistemin uygulama içi kredi kartı/Stripe ödeme altyapısı barındırması gerektiğini ve tüm gereksinimleri "must" olarak işaretlediğini belirtti. Claude ise koşu ve yüzme antrenmanları sırasında Apple Watch/Garmin akıllı saatlerinden Bluetooth üzerinden canlı nabız ve GPS telemetrisi çekilmesini zorunlu kıldı.

Bu durum teklifimin §4 (Neyi Yapmadığı) ve §6 bölümleriyle doğrudan çelişmektedir:
* Teklifimin §4 sınırlarında SportSync'in bir ticari ödeme/rezervasyon aracı olmadığı açıkça belirtilmiştir; nakit veya kart akışı yönetilmeyecektir.
* 10 haftalık dönem projesinde akıllı saat donanım sensör entegrasyonu (canlı nabız, GPS telemetrisi) projenin kapsamını gereksiz yere şişirmekte ve donanım bağımlılığı yaratmaktadır.
* Projenin asıl çekirdek değeri olan "etkinliğe gelmeyenlerin güvenilirlik puanının düşürülmesi" mantığı atlanmıştı; bu nedenle modellerin önerdiği ödeme ve sensör gereksinimleri elenerek yerine yoklama alma (REQ-004) ve güvenilirlik puanı düşüşü (REQ-005) eklendi.

### Evidence — the actual exchange
```text
Kullanıcı İstemi:
"SportSync uygulamasının problem ve çözüm özeti şudur: Amatör sporcular seviyesine uygun partner ve eksik oyuncu bulamıyor, en büyük sorun mazeretsiz etkinliğe katılmama durumudur. Branş bazlı ajanda ve güvenilirlik puanı vardır. Ödeme ve canlı saat telemetrisi yoktur. Öncelikleri ve kabul kriterleriyle 8 gereksinim yaz."

ChatGPT Çıktısı:
- REQ-004: Kullanıcılar uygulama içerisinden Stripe altyapısıyla halı saha veya tesis kiralama bedelini online ödemelidir. Öncelik: must.
- REQ-005: Koşu esnasında akıllı saat sensörlerinden gelen anlık nabız, kadans ve GPS verileri canlı grafiğe dökülmelidir. Öncelik: must.
Kabul Ölçütü: "Kullanıcı kart bilgilerini girer, ödeme onaylanır; koşu başladığında Apple Watch verileri harita üzerinde anlık çizilir."
```

### How I noticed
PROPOSAL.md dosyamın §4 (Scope Boundaries / Neyi Yapmadığı) kısımları ile asistanların çıktısını karşılaştırdığımda fark ettim. Modelin önerdiği gereksinimler uygulansaydı, sistem bir spor topluluk ajandası olmaktan çıkıp finansal ödeme aracı ve karmaşık donanım sürücüsü gerektiren bir yapıya dönüşecekti. Bu durum projenin teslim edilebilirliğini imkânsız kılacaktı.

### What I learned this week
Yapay zekâ modelleri spor ve fitness denildiğinde genel geçer ticari kalıpları (online ödeme entegrasyonları, akıllı saat sensör takibi gibi) projenin sınırlarını dikkate almadan otoriter bir şekilde önerebilmektedir. Bir sonraki aşamada modele istem verirken nelerin kapsam dışı olduğunu ve projenin spesifik iş mantığını (güvenilirlik puanı ve yoklama mekanizması) baştan kural olarak dayatmam gerektiğini öğrendim.
# Week 9 — Test report

<!--
Fill this in yourself on Saturday (ASSIGNMENT_09 §5.5). No assistant writes, translates or corrects it.
Short, plain sentences are enough; your English or Turkish will not be graded. Never write an e-mail address.

Bunu Cumartesi günü kendin doldur (ASSIGNMENT_09 §5.5). Hiçbir asistan yazmaz, çevirmez ya da düzeltmez.
Kısa ve sade cümleler yeterli; İngilizcen ya da Türkçen notlandırılmayacak. Asla bir e-posta adresi yazma.

Delete the comments when you are done. / Bitirince yorumları sil.
-->

## 1. The testers

<!-- Classmate testers: student numbers. Other testers: first name and the first letter of the surname.
     Write who tested in the lecture and who tested by Saturday. -->

| Tester | Classmate or outside | When (lecture / by Saturday) |
|---|---|---|
| Esra Bağrıyanık | Sınıf Arkadaşı | 26.11.2026 |

## 2. What was tested

<!-- The build (the version in S4), the test cases that ran, and the free use. -->

Hangi sürümü test ettim? → SportSync 1.0.0 (Build 7).
Nerede test ettim? → Kendi telefonumda, TestFlight üzerinden.
Neleri test ettim? → Triatlon ajandası, misafir erişimi, etkinlik ekranları ve e-posta doğrulaması.
Hangi sorunla karşılaştım? → Brevo API HTTP 403 hatası.
Bağımsız beta testleri neden yapılamadı? → Apple inceleme onayı henüz gelmedi.

## 3. The numbers

| Runs | pass | fail | blocked | Bugs high / medium / low | Fixed |
|---|---|---|---|---|---|
| 4 | 2 | 1 | 1 | 1/0/1 | 0 |

## 4. The three most important findings

<!-- For each: what the testers saw (BUG id), and what you did about it (the commit, or why not fixed). -->

1.Brevo HTTP 403 hatası ve aktivasyon beklenmesi.
2.Branş seçilmediğinde ajanda butonunun görünmemesi.
3.Misafir erişiminin çalışması ve etkinlik oluştururken giriş istenmesi.

## 5. What surprised me

<!-- The problem that you did not expect at all, and why you think you did not expect it. 2–3 sentences. -->
-Brevo'nun daha önce çalışmasına rağmen 403 hatası vermesine şaşırdım.
-Sorunu çözmek için Brevo destek ekibine e-posta gönderdim.
-Hesabın aktivasyon sürecinde olduğunu öğrendim ve çözüm bekliyorum.

## 6. The chatbot's tests

<!-- The total coverage of server/ from `pytest --cov=server --cov-report=term`, and the ids of the chatbot's server tests. -->
Bilgi	Değer
Coverage 84%
Başarılı otomatik test	23
Başarısız test	0
Chatbot testleri	TC-009-02, TC-009-03, TC-009-04, TC-009-05
Report testi	TC-010-01

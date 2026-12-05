# Week 10 — UAT report

<!--
Fill this in yourself on Saturday (ASSIGNMENT_10 §5.2). The results and the users' words come only from your runs,
and the decision for each requirement is yours; an assistant may only help you word your own sentences.
Short, plain sentences are enough; your English or Turkish will not be graded. Never write an e-mail address.

Bunu Cumartesi günü kendin doldur (ASSIGNMENT_10 §5.2). Sonuçlar ve kullanıcıların sözleri yalnız senin
çalıştırmalarından gelir ve her gereksinim için karar senindir; asistan yalnız kendi cümlelerini ifade etmene yardım edebilir.
Kısa ve sade cümleler yeterli; İngilizcen ya da Türkçen notlandırılmayacak. Asla bir e-posta adresi yazma.

Delete the comments when you are done. / Bitirince yorumları sil.
-->

## 1. The participants

<!-- First name and the first letter of the surname, and how they installed the app (the store, the version). -->

| Participant | How they took part (in person / video call) | The version they installed |
|---|---|---|
| Esra Bağrıyanık | in person | TestFlight 1.0.0 (8) |
| Zeynep A. | in person | TestFlight 1.0.0 (9) |
| İbrahim A. | in person | TestFlight 1.0.0 (9) |
| Esra B. | in person  |TestFlight 1.0.0 (9)  |


## 2. The results

| Scenario | Requirement | done | done with help | not done |
|---|---|---|---|---|
| UAT-01 |REQ-002  | 4 | 0 | 0 |
| UAT-02 |REQ-001 | 2 | 0 | 0 |
| UAT-03 |REQ-003  | 2 | 0 | 0 |
| UAT-04 |REQ-009  | 2 | 0 | 0 |
| UAT-05 |REQ-010  | 1 | 0 | 0 |
| UAT-06 |REQ-001  | 1 | 0 | 0 |

## 3. The decision for each requirement

<!-- Each functional 'must' requirement: accepted / accepted with a change / rejected, and why, from what your users did and said. -->

| Requirement | Decision | Why |
|---|---|---|
| REQ-001  | accepted |  E-posta doğrulaması ve hatalı kod kontrolü sorunsuz çalıştı. |
| REQ-002  | accepted | Antrenman programı sorunsuz çalıştı.  |
| REQ-003 | accepted | Etkinlik oluşturma özelliği sorunsuz çalıştı. |
| REQ-009 | accepted | Yapay zekâ asistanı sorunsuz çalıştı. |
| REQ-010  | accepted | Yapay zekâ cevabını raporlama özelliği sorunsuz çalıştı. |


## 4. What I changed

<!-- Each change that the UAT caused, with its commit, or why you did not change it. Write a CR- line in PROPOSAL.md for a requirement that changes. -->
Ana ekrana SportSync AI butonu ekledik. Yapay zekâ asistanının bağlantı sorununu giderdik. Yeni Build 9 sürümünü yükledik.
281c3ae	Mobil yapay zekâ asistanına erişim ve raporlama geliştirmesi
175d5e8	Gemini bağlantı hatalarının incelenmesi
15298a0	Gemini bağlantı hatalarının incelenmesi
b3c6c6c	Demo giriş özelliğinin eklenmesi

## 5. What the users said

<!-- The one sentence of a user, in their own words, that taught you the most, and what it taught you. -->
Kullanıcı yorumu: "Sorunsuz güzel çalıştı."

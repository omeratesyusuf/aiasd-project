# Week 9 — AI log

<!--
NO AI HELP ON THE AI LOG. IF AN ASSISTANT HELPS YOU WITH THIS LOG IN ANY WAY, THE LOG WILL EARN 0.
AI LOG'DA YAPAY ZEKA YARDIMI YOK. BU LOG'DA BİR ASİSTAN SANA HERHANGİ BİR ŞEKİLDE YARDIM EDERSE LOG 0 ALACAK.

Fill this in on Saturday, yourself. The log must tell how you used AI assistants in the whole week, in all of your
work: every real use, how you checked what you got, and what you did with it. A person will read the log and compare
it with your commits. Do not ask an assistant to write it, to improve it, to translate it or to correct its
language. Short, plain sentences are enough; your English or Turkish will not be graded.

Bunu Cumartesi günü kendin doldur. Log, bütün hafta boyunca, bütün işinde yapay zeka asistanlarını nasıl
kullandığını anlatmalı: her gerçek kullanımı, aldığını nasıl kontrol ettiğini ve onunla ne yaptığını. Bir insan
okuyacak ve commit'lerinle karşılaştıracak. Asistana yazdırma, geliştirtme, çevirtme ya da dilini düzelttirme. Kısa ve
sade cümleler yeterli; İngilizcen ya da Türkçen notlandırılmayacak.

Delete the comments when you are done. / Bitirince yorumları sil.
-->

## 1. My assistants

<!--
One row for each assistant you used this week. "Model": the model the app or the editor shows (if it shows none,
write "not shown"). "Free or paid": free / paid. "Plan": the name of the paid plan, or "-" if it is free.
Example row:
| ChatGPT | the model the app shows | paid | Plus |

Bu hafta kullandığın her asistan için bir satır. "Model": uygulamanın ya da editörün gösterdiği model (göstermiyorsa
"not shown" yaz). "Free or paid": ücretsiz (free) / ücretli (paid). "Plan": ücretli paketin adı, ücretsizse "-".
-->

| Assistant | Model | Free or paid | Plan |
|ChatGPT|GPT-6.2|paid|Plus|
|  |  |  |  |

## 2. Every use of an assistant this week

<!--
One row for each time an assistant really helped or was tried, in the order of the week. Write every real use,
not only the good ones.
"How I checked it": what you did before you kept the answer, for example: read all of the diff, ran the tests,
tried it on the phone, compared it with api.md, did not check.
"What I did with it": kept as it was / changed (what) / refused (why).
"Commit": the commit where the result went, or "not kept".
Example row:
| BUG-03, the empty bubble on 503 | ChatGPT | why the chat screen shows an empty bubble when the server answers 503 | read the diff; ran TC-012-04 again on the phone | kept the fix, refused the retry loop it added | e4f5a6b |

Haftanın sırasıyla, bir asistanın gerçekten yardım ettiği ya da denendiği her kullanım için bir satır. Yalnız
iyi gidenleri değil, her gerçek kullanımı yaz. "How I checked it": cevabı tutmadan önce ne yaptın (diff'in
tamamını okudum, testleri çalıştırdım, telefonda denedim, api.md ile karşılaştırdım, kontrol etmedim).
"What I did with it": olduğu gibi tuttum / değiştirdim (neyi) / reddettim (neden).
-->

| What for | Assistant | What I asked, in short | How I checked it | What I did with it | Commit |
|---|---|---|---|---|---|
| Login | ChatGPT | Başarısız giriş testlerini düzeltmesini istedim. | Hocanın 10 giriş testini çalıştırdım. |Testlerin geçmesini sağlayan değişikliği kullandım.  | 1d3643d |

## 3. How I worked with assistants this week

<!--
In 3 to 5 sentences, describe your way of working over the whole week: when you turned to an assistant, how you
usually checked its answers, what you usually kept or refused, and where it helped you and where it did not.

3–5 cümleyle bütün haftadaki çalışma biçimini anlat: bir asistana ne zaman başvurdun, cevaplarını genellikle
nasıl kontrol ettin, genellikle neyi tuttun ya da reddettin, nerede işine yaradı, nerede yaramadı.
-->
Bu hafta kodlama sırasında karşılaştığım hataları çözmek ve yeni özellikler geliştirmek için ChatGPT kullandım. Aldığım kodları projeme ekledikten sonra terminal üzerinden otomatik testleri ve TypeScript kontrollerini çalıştırdım. Hata aldığım zaman hata mesajlarını inceleyerek tekrar çözüm aradım. Yapay zekâ özellikle chatbot, Report özelliği ve antrenman ajandası geliştirmelerinde yardımcı oldu. Ancak Brevo hesabının aktivasyonu ve gerçek kullanıcı testleri gibi sorunları tek başına çözemedi.

## 4. What I did without an assistant

<!--
Which part of this week's work did you write or decide yourself? 1 or 2 sentences.
Bu haftanın işinin hangi kısmını asistansız yazdın ya da kendin kararlaştırdın? 1–2 cümle.
-->
Uygulamanın kullanıcı deneyimini geliştirmek için spor branşlarının ve etkinliklerin giriş yapmadan görüntülenebilmesine, e-posta doğrulamasının ise etkinlik oluşturma aşamasında istenmesine kendim karar verdim. Bu geliştirmelerin teknik uygulamasında yapay zekâdan destek aldım.
## 5. Next week

<!--
One thing you will do differently with assistants next week. 1 sentence.
Gelecek hafta asistanlarla farklı yapacağın bir şey. 1 cümle.
-->
Gelecek hafta yapay zekâdan aldığım kodları daha küçük parçalar halinde kontrol etmeyi ve her değişiklikten sonra test çalıştırmayı hedefliyorum.

## 6. Before this course and now

<!--
This part will not be graded, so I kindly ask you to write it honestly.
Before this course, how did you use AI assistants for code? What do you do differently now?
Write 2 or 3 sentences, and give example(s) if you can.

Bu kısım notlandırılmayacak, bu nedenle dürüstçe yazmanı rica ederim.
Bu dersten önce yapay zeka asistanlarını kod için nasıl kullanıyordun? Şimdi neyi farklı yapıyorsun?
2–3 cümle yaz ve yapabiliyorsan bir örnek ver.
-->

Bu hafta yapay zekâdan aldığım kodları otomatik testler, terminal çıktıları ve API kontrolleriyle doğrulamaya çalıştım.

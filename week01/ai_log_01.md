# Week 1 — AI log

> **Worth 2 points, and a person reads it.** Not graded on how much or how little you
> used AI — on whether you noticed something. The Evidence block is not optional: a
> claim with nothing pasted under it earns nothing.
>
> Delete these quoted instructions before you commit.

**What I used AI for**

ChatGPT'yi Python kurulumu, VS Code'da dosyaları düzenleme ve ödevdeki hataları çözmek için kullandım. Ayrıca Transformer, Attention ve Token konularını anlamak için yardım aldım.

**What it got right**

Python 3.12 ve sanal ortamı kurmamda yardımcı oldu. hello.py dosyamdaki input, liste, for döngüsü ve f-string kullanımını açıkladı. Kontrol sisteminin verdiği hataları anlamamı sağladı.

**What it got wrong, or what I had to correct**

ChatGPT başta llm_notes.md dosyasına yazdıklarımın neden görünmediğini anlayamadı. Birkaç kez dosyayı kontrol ettik. Daha sonra aynı isimde iki dosya olduğunu bulduk. Benim düzenlediğim dosya farklı klasörde olduğu için kontrol sistemi yazdıklarımı saymıyordu.

**Evidence — the actual exchange**

```

ChatGPT:
Şimdi bunu kontrol edelim.
Get-Content .\week01\llm_notes.md
Ben:
2674
ChatGPT:
Sorunu bulduk! Terminalde gönderdiğin llm_notes.md
dosyasında bizim birlikte yazdığımız cevapların
hiçbiri görünmüyor. Yalnızca hocanın boş şablonu var.

ChatGPT:
Get-ChildItem -Recurse -Filter "llm_notes.md" |
Select-Object FullName, Length

```

**How I noticed**

Ödevimi kontrol ettiğimde 300 kelime yazmama rağmen sistem sadece 2 kelime buldu. İlk başta neden olduğunu anlamadım. Sonra terminalden dosyaları kontrol ettik ve aynı isimde iki dosya olduğunu gördük. Ben yanlış klasördeki dosyaya yazıyormuşum. Yazdıklarımı doğru klasöre aktarınca PASS oldu.

**What I learned this week**

Bu hafta Python 3.12 kurmayı ve sanal ortam oluşturmayı öğrendim. VS Code'da terminal kullanmayı ve Python kodunu çalıştırmayı denedim. `input`, liste, `for` döngüsü ve f-string kullanarak küçük bir program yaptım. Ayrıca dosyaların doğru klasörde olmasının önemli olduğunu öğrendim. Transformer ve Attention konularını biraz daha anladım ama token konusu hâlâ kafamı karıştırıyor.

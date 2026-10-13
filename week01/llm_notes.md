# Week 1 — LLM Exploration Notes

**Student:** <!-- your name -->
**Date:** <!-- -->

> **Minimum 300 words, in your own sentences.** The three sections marked ⚓ are the
> ones anchored to your own twenty minutes — a model that was not in your conversation
> cannot write them for you. A fluent, correct, general essay about transformers earns
> fewer marks than a rougher one that is visibly about your session.
>
> Delete these quoted instructions before you commit.

## The two assistants I used

1. ChatGPT — OpenAI
2. Google Gemini — Google

Bu çalışmada iki farklı yapay zekâ asistanından yararlandım: ChatGPT ve Google Gemini. ChatGPT'yi ödevin gerekliliklerini anlamak, VS Code üzerinde Python ortamını kurmak ve eksik dosyalarımı kontrol etmek için kullandım. Gemini'ye ise Transformer ve Attention mekanizmasının nasıl çalıştığını sordum. Gemini, konuyu bilgisayar mühendisliğiyle ilgili veri yapıları ve bellek yönetimi örnekleri üzerinden açıkladı. İki asistanın cevaplarını incelerken verilen teknik bilgilerin her zaman doğru olmayabileceğini fark ettim. Özellikle Gemini'nin Self-Attention mekanizmasının zaman karmaşıklığı hakkındaki açıklamasını ayrıca kontrol etmem gerekti.

---

## What a transformer is

<!-- In your own words. Not a definition you can look up — an explanation you could
     give a classmate who missed the lecture. -->

## What problem attention solves

Attention mekanizması olmasaydı yapay zekâ, özellikle uzun cümlelerde kelimeler arasındaki bağlantıları kurmakta zorlanabilirdi. Hangi kelimenin hangisiyle ilişkili olduğunu belirlemek ve cümlenin anlamını doğru yorumlamak daha zor olurdu.

## How the next token is generated

Yapay zekâ önce cümlenin genel anlamını ve önceki kelimeleri değerlendirir. Sonrasında öğrendiği bilgilerden yararlanarak sıradaki kelimenin veya kelime parçasının ne olabileceğini hesaplar. Bunun için her seferinde internette arama yapmaz. Birden fazla olası devam bulunduğundan aynı soruya bazen farklı cevaplar verebilir.

---

## ⚓ Where one of them was vague, wrong, or better than I expected
Transformer, bir cümledeki kelimeleri inceleyerek hangi kelimelerin birbiriyle bağlantılı olduğunu anlamaya çalışan bir yapay zekâ mimarisidir. Kelimeler arasındaki ilişkileri değerlendirerek cümlenin anlamını ve bağlamını daha iyi anlamaya yardımcı olur.
```
Gemini:
Self-Attention, O(N) karmaşıklığındaki sıralı taramayı ortadan kaldırarak, tüm kelimelerin birbirine O(1) sürede (tek bir matris çarpımıyla) "pointer" atmasını sağlayan donanımsal düzeyde optimize edilmiş bir arama (lookup) mekanizmasıdır.
```
Gemini, Self-Attention mekanizmasının O(1) sürede çalıştığını söyledi. Ancak araştırınca standart Self-Attention'ın kelime sayısına göre O(N²) karmaşıklığa sahip olduğunu öğrendim. O(N²) daha az maliyetli değildir. Transformer'ın avantajı işlemleri paralel gerçekleştirebilmesidir. Bu örnek bana yapay zekânın verdiği teknik bilgileri kontrol etmem gerektiğini gösterdi.

## ⚓ Tokens, counted on my own hello.py

hello.py dosyamda kullanıcıya adını sordum ve SportSync'teki sporları listeledim. Kodumda kelimeler dışında parantezler, tırnak işaretleri ve farklı semboller de var. Tokenların sadece kelimelerden oluşmadığını öğrendim. Bu yüzden kodumdaki kelime sayısıyla token sayısı aynı değil.
hello.py dosyamda kullanıcıdan isim alıp sporları listeledim. Kodumun yaklaşık 170–220 token olabileceğini düşünüyorum. Çünkü kodda sadece kelimeler yok, parantezler, tırnak işaretleri, değişken isimleri ve boşluklar da var. Mesela `sports` listesi, `for` döngüsü ve `f-string` içindeki işaretler de token sayısını etkileyebilir. Bu yüzden token sayısıyla kelime sayısının aynı olmadığını öğrendim.

## ⚓ What I still do not understand

Token konusunu hâlâ tam anlayamadım. Kelimelerin ve bazı işaretlerin tokenlara ayrılabildiğini öğrendim ama bir kelimenin neden bazen tek token, bazen birkaç token olduğunu tam bilmiyorum. Özellikle Python kodumda kaç token olduğunu nasıl hesaplayacağımı ve hangi işaretlerin ayrı token sayıldığını anlamakta zorlanıyorum.

## The same question asked twice

Soru: Token nedir?
Bilgisayar mühendisliği ve yapay zeka dünyasında token, metinlerin yapay zeka modelleri (özellikle Dil Modelleri - LLM'ler) tarafından işlenebilmesi için bölündüğü en küçük anlamlı veri parçacığıdır.

İkinci sorum:
Bilgisayar mühendisliği öğrencisiyim. Yapay zekâdaki token kavramını tam anlamadım. Python kodundan basit örnekler vererek kelime ile token arasındaki farkı açıklar mısın? Çok teknik terimler kullanma.

Gemini'nin cevabı:
Yani her kelime bir token olabilir, ancak her token bir kelime değildir.

İlk sorumda tokenı daha teknik anlattı. İkinci sorumda basit anlatmasını isteyince örnekler verdi ve benim için daha anlaşılır oldu. Soruyu daha açık yazınca cevabın da değiştiğini gördüm.


## One thing a model got wrong
**Soru:** Standart Self-Attention mekanizmasının zaman karmaşıklığı nedir?

**Gemini:** İlk açıklamasında O(1) olduğunu söyledi.

**ChatGPT:** Standart Self-Attention'da tokenlar arasındaki ilişkileri hesaplamanın maliyeti O(N²) ölçeğinde büyür.

Benim değerlendirmem: Gemini'nin ilk cevabı yanlıştı. ChatGPT'nin açıklamasından O(N²)'nin daha maliyetli olduğunu, Transformer'ın avantajının ise işlemleri paralel yapabilmesi olduğunu öğrendim. Yapay zekânın her söylediğinin doğru olmadığını fark ettim.


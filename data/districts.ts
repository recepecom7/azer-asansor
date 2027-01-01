import type { FAQItem } from "@/components/FAQ";

export interface DistrictImage {
  src: string;
  alt: string;
  caption: string;
}

export interface DistrictData {
  key: "konyaalti" | "lara" | "muratpasa" | "kepez" | "dosemealti" | "aksu";
  name: string;
  evdenEveSlug: string;
  asansorluSlug: string;
  heroTitleEvdenEve: string;
  heroTitleAsansorlu: string;
  heroSubtitleEvdenEve: string;
  heroSubtitleAsansorlu: string;
  neighborhoods: string[];
  buildingRealitiesTitle: string;
  buildingRealitiesParagraphs: string[];
  asansorluRealitiesTitle: string;
  asansorluRealitiesParagraphs: string[];
  durationNote: string;
  pricingNote: string;
  processSteps: { title: string; detail: string }[];
  images: DistrictImage[];
  evdenEveFaqs: FAQItem[];
  asansorluFaqs: FAQItem[];
}

export const DISTRICTS_DATA: Record<DistrictData["key"], DistrictData> = {
  konyaalti: {
    key: "konyaalti",
    name: "Konyaaltı",
    evdenEveSlug: "konyaalti-evden-eve-nakliyat",
    asansorluSlug: "konyaalti-asansorlu-nakliyat",
    heroTitleEvdenEve: "Konyaaltı Evden Eve Nakliyat — Sigortalı & Asansörlü Taşıma",
    heroTitleAsansorlu: "Konyaaltı Asansörlü Nakliyat — 22. Kata Kadar Mobil Asansör",
    heroSubtitleEvdenEve:
      "Liman, Hurma, Gürsu, Uncalı, Siteler ve Sarısu mahallelerinde site yönetim kurallarına tam uyumlu, sigortalı ve dış cephe asansörlü evden eve nakliyat.",
    heroSubtitleAsansorlu:
      "Konyaaltı'nın yüksek katlı rezidans ve sitelerinde 22. kata kadar ulaşan operatörlü mobil asansör ile hızlı, güvenli ve hasarsız eşya taşıma.",
    neighborhoods: ["Liman", "Hurma", "Gürsu", "Uncalı", "Siteler", "Sarısu", "Altınkum", "Öğretmenevleri", "Toros"],
    buildingRealitiesTitle: "Konyaaltı'nda Site Yönetimi, Yüksek Kat ve Taşıma Gerçekleri",
    buildingRealitiesParagraphs: [
      "Konyaaltı ilçesi, özellikle Liman, Hurma ve Uncalı bölgelerinde yoğunlaşan çok katlı modern siteler ve rezidanslardan oluşur. Bu yapılarda bina içi yük asansörlerinin kullanım saatleri site yönetimleri tarafından sıkı biçimde sınırlandırılır ve bazı binalarda büyük mobilyaların iç asansörle taşınmasına kesinlikle izin verilmez. Azer Asansör olarak taşınma gününden önce site yönetimiyle randevu saatini ve araç park alanını netleştiriyor, 15–20 dakikada kurulan dış cephe mobil asansörümüzle bina içi trafiği hiç meşgul etmeden doğrudan balkon veya pencere üzerinden taşıma yapıyoruz.",
      "Gürsu, Altınkum ve Öğretmenevleri gibi sahile yakın bölgelerde ise sokak genişlikleri ve yaz aylarındaki araç park yoğunluğu operasyon planlamasını doğrudan etkiler. Bu mahallelerde kamyon ve asansör aracının cepheye sıfır yanaşabilmesi için sabah erken saatleri tercih ediyor, gerekirse kompakt araçlarla aktarma yapıyoruz. Her odadaki mobilya ve beyaz eşyalar kalın balonlu naylon, kraft kâğıt ve köşe koruyucularla ambalajlandıktan sonra marangoz ekibimiz tarafından sökülüp yeni adresinizde aynı özenle kurulur.",
      "Sarısu ve Toros mahallelerindeki yeni yerleşim projelerinde kat yüksekliği sıklıkla 10 ile 18 kat arasında değişir. Merdiven veya dar bina asansörüyle saatler sürecek bu taşımalar, 22. kata kadar uzanabilen hidrolik dış cephe asansörümüz sayesinde ortalama 4–5 saat içinde tamamlanır. Tüm süreç sözleşmeli ve nakliyat emtia sigortası kapsamında yürütülür."
    ],
    asansorluRealitiesTitle: "Konyaaltı'nda Mobil Asansör Kurulumu ve Operasyon Planı",
    asansorluRealitiesParagraphs: [
      "Konyaaltı'nda dış cephe asansörü kurulumu öncesinde bahçe duvarı, peyzaj alanı, tente veya elektrik hattı gibi fiziksel engeller ücretsiz keşif sırasında kontrol edilir. Uncalı ve Hurma'daki havuzlu sitelerde asansör aracının beton zemine veya site içi yürüyüş yoluna zarar vermemesi için destek takozları kullanılır.",
      "Asansör platformumuz tek seferde 300–400 kg yük taşıyabilir; bu sayede L koltuk takımları, çift kapılı buzdolapları, gardırop panelleri ve cam yemek masaları merdiven köşelerine çarpma riski olmadan doğrudan araca indirilir. Kendi nakliye aracını ayarlamış müşterilerimiz için sadece operatörlü mobil asansör kiralama seçeneğimiz de aynı gün içinde aktiftir."
    ],
    durationNote:
      "Konyaaltı içi 2+1 veya 3+1 daire taşımaları asansör kurulumu dahil ortalama 4–5 saatte, 4+1 ve dubleks taşımaları 6–7 saatte tamamlanır.",
    pricingNote:
      "Konyaaltı'nda fiyatlar daire tipi, cephe kat sayısı (özellikle 8. kat üzeri asansör gereksinimi) ve mahalleler arası mesafeye göre ücretsiz keşif sonrası sabitlenir.",
    processSteps: [
      { title: "Ücretsiz Keşif & Site İzni", detail: "Eşya hacmi, balkon/pencere açıklığı ve site içi park alanı yerinde veya WhatsApp fotoğrafı ile incelenir." },
      { title: "Profesyonel Paketleme & Marangozluk", detail: "Kırılacak eşyalar kolilenir, beyaz eşyalar sabitlenir, gardırop ve yatak grupları numaralandırılarak sökülür." },
      { title: "15 Dakikada Asansör Kurulumu", detail: "Bina cephesine kurulan mobil asansörle eşyalar sarsıntısız ve hızlı şekilde kapalı kasa araca yüklenir." },
      { title: "Sigortalı Teslimat & Kurulum", detail: "Yeni dairenizde mobilyalar tekrar monte edilir, beyaz eşyalar yerine yerleştirilir ve kontrol sonrası teslim edilir." },
    ],
    images: [
      { src: "/images/antalya-konyaalti-nakliyat.jpg", alt: "Konyaaltı yüksek katlı sitede asansörlü evden eve nakliyat operasyonu", caption: "Konyaaltı site içi mobil asansör kurulumu" },
      { src: "/images/hero-real.jpg", alt: "Konyaaltı evden eve nakliyat 22. kata kadar dış cephe asansörü", caption: "22. kata kadar ulaşan dış cephe asansörü" },
      { src: "/images/antalya-asansorlu-nakliyat.jpeg", alt: "Konyaaltı mobilya ambalajlama ve güvenli eşya taşıma ekibi", caption: "Özenli ambalajlama ve korumalı yükleme" },
      { src: "/images/hero-trucks.png", alt: "Azer Asansör Konyaaltı kapalı kasa nakliyat araç filosu", caption: "Kapalı kasa, temiz ve donanımlı nakliye araçları" },
    ],
    evdenEveFaqs: [
      { question: "Konyaaltı Liman ve Hurma'daki sitelerde yönetimden izin almak gerekir mi?", answer: "Evet, çoğu site yönetimi taşınma günü ve saati için önceden bildirim ister. Dış cephe asansörü kullandığımız için bina içi asansörü meşgul etmeyiz, bu da onay sürecini çok kolaylaştırır." },
      { question: "Konyaaltı evden eve nakliyat fiyatları neye göre belirlenir?", answer: "Fiyatlar daire büyüklüğü (1+1, 2+1, 3+1), kat sayısı, dış cephe asansörü gereksinimi ve mesafeye göre ücretsiz keşif sonrası sabit olarak belirlenir." },
      { question: "Uncalı ve Gürsu'da yüksek katlara asansörünüz ulaşıyor mu?", answer: "Evet, hidrolik mobil asansörümüz 22. kata kadar güvenle çıkabilmektedir." },
      { question: "Taşıma sırasında eşyalarım sigortalı mı?", answer: "Tüm Konyaaltı taşımalarımız sözleşmeli ve nakliyat emtia sigortası kapsamındadır." },
      { question: "Aynı gün içinde Konyaaltı'ndan başka ilçeye taşınabilir miyim?", answer: "Evet. Sabah başlayan operasyonla Konyaaltı'ndan Lara, Muratpaşa, Kepez veya Döşemealtı'na taşınma aynı gün tamamlanır." },
    ],
    asansorluFaqs: [
      { question: "Konyaaltı'nda sadece mobil asansör kiralayabilir miyim?", answer: "Evet, kendi aracınızla taşınıyorsanız operatörlü mobil asansörümüzü saatlik veya günlük olarak kiralayabilirsiniz." },
      { question: "Asansör kurulumu site bahçesine zarar verir mi?", answer: "Hayır. Denge ayakları altına özel koruyucu takozlar yerleştirilir ve peyzaja temas edilmez." },
      { question: "Balkon korkuluğu cam olan dairelerde asansör kurulabilir mi?", answer: "Evet, geniş pencere veya balkon kapısı açıklığı ölçüldükten sonra uygun platform açısı ile güvenli yükleme yapılır." },
      { question: "Konyaaltı mobil asansör kiralama ücreti neye göre belirlenir?", answer: "Kat yüksekliği, kurulum süresi ve taşınacak eşya yoğunluğuna göre ücretsiz keşif veya telefon görüşmesi sonrasında net fiyat verilir." },
      { question: "Acil durumlarda aynı gün asansör yönlendiriyor musunuz?", answer: "Müsaitlik durumuna göre Konyaaltı içine 1–2 saat içinde mobil asansör yönlendirebiliyoruz." },
    ],
  },

  lara: {
    key: "lara",
    name: "Lara",
    evdenEveSlug: "lara-evden-eve-nakliyat",
    asansorluSlug: "lara-asansorlu-nakliyat",
    heroTitleEvdenEve: "Lara Evden Eve Nakliyat — Sigortalı & Asansörlü Taşıma",
    heroTitleAsansorlu: "Lara Asansörlü Nakliyat — Rezidans & Site Odaklı Mobil Asansör",
    heroSubtitleEvdenEve:
      "Şirinyalı, Fener, Çağlayan, Güzeloba, Ermenek ve Kundu mahallelerinde hassas mobilyalar ve yüksek katlı rezidanslar için sigortalı, asansörlü ev taşıma.",
    heroSubtitleAsansorlu:
      "Lara'daki lüks rezidans ve sitelerde çiziksiz, sessiz ve hızlı taşıma için 22. kata kadar operatörlü dış cephe asansörü hizmeti.",
    neighborhoods: ["Şirinyalı", "Fener", "Çağlayan", "Güzeloba", "Ermenek", "Kundu", "Yeşilbahçe", "Kırcami"],
    buildingRealitiesTitle: "Lara'da Rezidans Kuralları, Sahil Hattı ve Hassas Eşya Taşımacılığı",
    buildingRealitiesParagraphs: [
      "Lara bölgesi; Şirinyalı ve Fener'deki köklü çok katlı apartmanlardan, Güzeloba ve Çağlayan'daki yüksek güvenlikli rezidanslara kadar geniş bir konut profiline sahiptir. Bu bölgedeki dairelerde genellikle lake kaplamalı mobilyalar, büyük boyutlu cam masalar, ankastre beyaz eşyalar ve özel tasarım gardıroplar bulunur. Standart taşıma yöntemleriyle merdiven boşluklarından geçirilen bu eşyalarda sürtme ve köşe ezilmesi riski yüksektir; bu nedenle Lara taşımalarında çift katmanlı balonlu naylon, kalın keçe battaniye ve dış cephe asansörü standart olarak uygulanır.",
      "Fener ve Çağlayan caddesi çevresindeki lüks sitelerde güvenlik giriş kayıtları, hafta sonu taşıma kısıtlamaları ve site içi araç yönlendirme kuralları bulunur. Ekibimiz taşınma öncesinde site yönetimiyle koordinasyon kurarak uygun zaman dilimini rezerve eder. Kundu ve Ermenek yönündeki geniş site ve villa yerleşimlerinde ise büyük hacimli eşyalar için geniş kasa araçlarımızla tek seferde taşıma gerçekleştirilir.",
      "Lara'da falezler ve sahil hattı boyunca esen rüzgâr dikkate alınarak dış cephe asansörü kurulumunda rüzgâr ve eğim sensörlü stabilizasyon kontrolleri titizlikle yapılır. Tüm eşyalarınız sözleşmeli ve sigortalı taşıma güvencesi altındadır."
    ],
    asansorluRealitiesTitle: "Lara'da Yüksek Katlı Binalar İçin Güvenli Asansör Kurulumu",
    asansorluRealitiesParagraphs: [
      "Lara'nın Şirinyalı, Yeşilbahçe ve Güzeloba mahallelerindeki 10–18 katlı binalarda dış cephe asansörü hem zaman tasarrufu sağlar hem de komşuların bina asansörünü kullanmasını engellemez. 15 dakikada kurulan sistemimizle 3+1 bir dairenin tüm büyük mobilya ve kolileri yaklaşık 2 saatte araca yüklenir.",
      "Cephe mesafesinin dar olduğu ara sokaklarda teleskopik bomlu kompakt mobil asansör araçlarımız devreye girer. Operatörlerimiz eşyanın platforma dengeli yerleştirilmesinden daire içine güvenli alınmasına kadar her aşamayı bizzat yönetir."
    ],
    durationNote:
      "Lara içi standart 2+1 ve 3+1 ev taşımaları ortalama 4–5 saatte, büyük 4+1 ve villa taşımaları ise paketleme dahil 6–8 saatte tamamlanır.",
    pricingNote:
      "Lara evden eve nakliyat fiyatları eşya hacmi, özel ambalajlama gereksinimi, kat sayısı ve asansör kullanımına göre ücretsiz keşif sonrası netleştirilir.",
    processSteps: [
      { title: "Yerinde Keşif & Hassas Eşya Planı", detail: "Özel mobilyalar, piyano/kasa veya antika eşyalar incelenir, gerekli ambalaj malzemesi belirlenir." },
      { title: "Çift Katmanlı Ambalajlama", detail: "Lake mobilyalar, cam yüzeyler ve elektronik cihazlar balonlu naylon, streç ve koruyucu battaniyelerle sarılır." },
      { title: "Dış Cephe Asansörü ile Yükleme", detail: "Bina içine zarar vermeden doğrudan balkon veya pencereden araca kontrollü iniş sağlanır." },
      { title: "Yeni Adreste Montaj & Yerleşim", detail: "Mobilyalar uzman marangozlarımız tarafından kurulur, beyaz eşyalar bağlanır ve son kontrol yapılır." },
    ],
    images: [
      { src: "/images/hero-real.jpg", alt: "Lara Şirinyalı yüksek katlı binada dış cephe nakliyat asansörü", caption: "Lara yüksek katlı rezidans asansör kurulumu" },
      { src: "/images/muratpasa-nakliye.jpg", alt: "Lara Fener ve Çağlayan evden eve nakliyat paketleme hizmeti", caption: "Hassas mobilyalar için özel ambalajlama" },
      { src: "/images/antalya-konyaalti-nakliyat.jpg", alt: "Lara Güzeloba site içi asansörlü eşya taşıma", caption: "Güzeloba sitelerinde hızlı ve güvenli yükleme" },
      { src: "/images/project-lift.png", alt: "Lara mobil yük asansörü operatör kontrolü", caption: "Operatörlü mobil asansör sistemi" },
    ],
    evdenEveFaqs: [
      { question: "Lara Şirinyalı ve Fener'deki rezidanslarda hafta sonu taşıma yapılıyor mu?", answer: "Site yönetiminin izin verdiği saat aralıklarında hafta sonu da taşıma yapıyoruz. Kurallar gereği hafta içi gerekiyorsa sabah erken saatte planlama yapılır." },
      { question: "Lake ve cam mobilyalar çizilmeden nasıl taşınıyor?", answer: "Köşe koruyucular, kalın keçe battaniyeler ve çift kat balonlu naylon ile sarıldıktan sonra dış cephe asansörüyle taşınır." },
      { question: "Lara Güzeloba'da 12. kat için asansörlü nakliyat mümkün mü?", answer: "Evet, mobil asansörümüz 22. kata kadar ulaşabildiği için Güzeloba'daki tüm yüksek katlı sitelerde rahatlıkla çalışır." },
      { question: "Lara evden eve nakliyat fiyatları nasıl belirlenir?", answer: "Eşya hacmi, kat sayısı, özel ambalajlama gereksinimi ve asansör kullanımına göre ücretsiz keşif sonrası net ve sabit fiyat sunulur." },
      { question: "Eşya toplama ve kolileme hizmetini de siz yapıyor musunuz?", answer: "Evet, anahtar teslim paketimiz kapsamında mutfak eşyaları ve kıyafetler dahil tüm kolileme işlemlerini ekibimiz yapar." },
    ],
    asansorluFaqs: [
      { question: "Lara'da mobil asansör kaç dakikada kurulur?", answer: "Araç konumlandıktan sonra yaklaşık 15–20 dakika içinde asansör çalışmaya hazır hale gelir." },
      { question: "Dar sokaklı eski Lara apartmanlarına asansör aracı girer mi?", answer: "Evet, farklı araç boyutlarımız sayesinde dar sokaklarda da kurulum yapabiliyoruz." },
      { question: "Sadece inşaat malzemesi veya beyaz eşya için asansör kiralanır mı?", answer: "Evet, tek parça eşya, klima, cam balkon veya tadilat malzemesi için de kısa süreli asansör kiralama sunuyoruz." },
      { question: "Lara'da asansörlü taşıma bina dış cephesine zarar verir mi?", answer: "Hayır, asansör platformu yalnızca pencere veya balkon hizasına yanaşır, cepheye baskı yapmaz." },
      { question: "Asansör operatörü fiyata dahil mi?", answer: "Evet, tüm mobil asansör kiralamalarımız deneyimli operatör eşliğinde yapılır." },
    ],
  },

  muratpasa: {
    key: "muratpasa",
    name: "Muratpaşa",
    evdenEveSlug: "muratpasa-evden-eve-nakliyat",
    asansorluSlug: "muratpasa-asansorlu-nakliyat",
    heroTitleEvdenEve: "Muratpaşa Evden Eve Nakliyat — Dar Sokak & Merkez Uzmanı",
    heroTitleAsansorlu: "Muratpaşa Asansörlü Nakliyat — Hızlı Kurulum & Güvenli Taşıma",
    heroSubtitleEvdenEve:
      "Meltem, Kızıltoprak, Yıldız, Varlık, Bahçelievler ve Kızılsaray mahallelerinde dar sokak ve merkez trafiğine özel planlı, sigortalı ev taşıma.",
    heroSubtitleAsansorlu:
      "Muratpaşa'nın bina asansörü olmayan veya dar merdivenli yapılarında dış cepheden hasarsız ve hızlı eşya indirme-çıkarma hizmeti.",
    neighborhoods: ["Meltem", "Kızıltoprak", "Yıldız", "Varlık", "Bahçelievler", "Kızılsaray", "Memurevleri", "Soğuksu", "Yenigün"],
    buildingRealitiesTitle: "Muratpaşa'da Dar Sokak Lojistiği ve Asansörsüz Binalarda Çözüm",
    buildingRealitiesParagraphs: [
      "Muratpaşa, Antalya'nın en yoğun yerleşim dokusuna sahip merkez ilçesidir. Meltem, Bahçelievler, Memurevleri ve Kızılsaray mahallelerindeki binaların büyük bölümü 4–8 katlı olup iç asansörleri ya hiç yoktur ya da büyük mobilyaları alamayacak kadar dardır. Dar merdiven boşluklarından koltuk, buzdolabı veya gardırop indirmek hem eşyaya zarar verir hem de apartman duvarlarında hasara yol açar. Azer Asansör, bu binalarda dış cephe mobil asansörü kullanarak eşyaları doğrudan balkondan araca aktarır.",
      "Yıldız, Varlık ve Kızıltoprak çevresindeki ara sokaklarda park etmiş araçlar ve tek yönlü trafik akışı nedeniyle büyük nakliye kamyonlarının manevra alanı kısıtlıdır. Bu yüzden Muratpaşa operasyonlarımızda keşif aşamasında sokak genişliğini ve park noktasını mutlaka ölçüyor, trafiğin sakin olduğu sabah saatlerinde ekip yönlendirmesi yapıyoruz.",
      "Merkez ilçede aynı gün içinde farklı mahallelere (örneğin Meltem'den Konyaaltı'na veya Kızıltoprak'tan Lara'ya) yapılan taşımalar sıkça tercih edilir. Eşyalarınız sigortalı taşıma sözleşmesiyle güvence altına alınır ve tüm mobilya söküm-kurulum işlemleri uzman marangozlarımız tarafından gerçekleştirilir."
    ],
    asansorluRealitiesTitle: "Muratpaşa'da Eski ve Dar Merdivenli Binalarda Asansör Avantajı",
    asansorluRealitiesParagraphs: [
      "Muratpaşa'da özellikle 5. kat ve üzerindeki asansörsüz apartmanlarda geleneksel hamaliye yöntemiyle taşıma hem çok yorucu hem de risklidir. Mobil asansörümüz sayesinde 3+1 bir evin tüm eşyaları merdiven kullanılmadan yaklaşık 90–120 dakikada araca yüklenir.",
      "Ayrıca Meltem ve Soğuksu bölgesindeki cadde üzeri binalarda araç konumlandırması için uygun açı tespit edilerek yaya ve araç trafiğini aksatmadan güvenli kurulum yapılır."
    ],
    durationNote:
      "Muratpaşa merkez içi taşımalar trafik yoğunluğu dışındaki saatlerde planlanarak ortalama 3,5–5 saat içinde tamamlanır.",
    pricingNote:
      "Muratpaşa'da fiyatlar kat sayısı, binada dış cephe asansörü kurulabilirliği ve dar sokak aktarma ihtiyacına göre ücretsiz keşifte netleşir.",
    processSteps: [
      { title: "Sokak & Cephe Keşfi", detail: "Araç yanaşma mesafesi, balkon/pencere uygunluğu ve park alanı taşınma öncesi kontrol edilir." },
      { title: "Komple Ambalaj & Demontaj", detail: "Tüm mobilyalar ve beyaz eşyalar darbelere karşı sarılarak taşımaya hazır hale getirilir." },
      { title: "Merdivensiz Asansörlü İndirme", detail: "Dar merdiven riski olmadan dış cephe asansörüyle hızlı ve sessiz yükleme yapılır." },
      { title: "Düzenli Yerleştirme & Montaj", detail: "Yeni evinizde tüm mobilyalar kurulup odalara yerleştirilerek teslim edilir." },
    ],
    images: [
      { src: "/images/muratpasa-nakliye.jpg", alt: "Muratpaşa merkez mahallede evden eve nakliyat yükleme operasyonu", caption: "Muratpaşa merkezde düzenli ve hızlı yükleme" },
      { src: "/images/hero-real.jpg", alt: "Muratpaşa asansörsüz apartmanda dış cephe mobil asansör kurulumu", caption: "Asansörsüz binalarda dış cephe asansörü çözümü" },
      { src: "/images/antalya-asansorlu-nakliyat.jpeg", alt: "Muratpaşa eşya paketleme ve koruma malzemeleri", caption: "Darbelere karşı tam koruma sağlayan paketleme" },
      { src: "/images/hero-trucks.png", alt: "Muratpaşa dar sokaklara uygun nakliyat araçları", caption: "Şehir içi taşımaya uygun kapalı kasa filo" },
    ],
    evdenEveFaqs: [
      { question: "Muratpaşa'daki dar sokaklara büyük nakliyat kamyonu girebilir mi?", answer: "Keşif sırasında sokağın genişliği kontrol edilir. Büyük araç giremeyen sokaklarda kompakt araç veya uygun açılı asansör aracı planlanır." },
      { question: "Binamızda asansör yok, 6. kattan eşya nasıl iner?", answer: "Dış cephe mobil asansörümüzü balkona veya geniş pencereye kurarak merdiven kullanmadan güvenle indiriyoruz." },
      { question: "Muratpaşa evden eve nakliyat fiyatları nasıl belirlenir?", answer: "Daire büyüklüğü, bina kat durumu, dış cephe asansörü ihtiyacı ve sokak erişimine göre ücretsiz keşif sonrası net fiyat belirlenir." },
      { question: "Meltem ve Bahçelievler'de aynı gün taşınma mümkün mü?", answer: "Evet, müsaitlik durumunda aynı gün içinde keşif ve taşıma planlaması yapabiliyoruz." },
      { question: "Eşya sigortası tüm Muratpaşa taşımalarında geçerli mi?", answer: "Evet, tüm evden eve nakliyat hizmetlerimiz sözleşmeli ve sigortalıdır." },
    ],
    asansorluFaqs: [
      { question: "Muratpaşa'da cadde üzerindeki binalara asansör kurulabilir mi?", answer: "Evet, kaldırım ve cephe mesafesi uygun olan binalarda güvenlik şeridi çekilerek kısa sürede kurulum yapılır." },
      { question: "Asansör kaçıncı kata kadar ulaşır?", answer: "Mobil asansörümüz 22. kata kadar ulaşmaktadır; Muratpaşa'daki tüm apartman ve siteler için yeterlidir." },
      { question: "Sadece koltuk veya buzdolabı indirmek için asansör çağırabilir miyim?", answer: "Evet, tek parça ağır eşyalar için de uygun fiyatlı mobil asansör kiralama hizmeti veriyoruz." },
      { question: "Kurulum için elektrik bağlantısı gerekiyor mu?", answer: "Hayır, mobil asansörlerimiz kendi motor ve hidrolik sistemine sahiptir, bina elektriğine ihtiyaç duymaz." },
      { question: "Muratpaşa mobil asansör kiralama fiyatı neye göre değişir?", answer: "Kat yüksekliği ve çalışma süresine göre operatörlü olarak fiyatlandırılır; hemen arayarak net bilgi alabilirsiniz." },
    ],
  },

  kepez: {
    key: "kepez",
    name: "Kepez",
    evdenEveSlug: "kepez-evden-eve-nakliyat",
    asansorluSlug: "kepez-asansorlu-nakliyat",
    heroTitleEvdenEve: "Kepez Evden Eve Nakliyat — Toplu Konut & Site Taşıma Uzmanı",
    heroTitleAsansorlu: "Kepez Asansörlü Nakliyat — Hızlı, Ekonomik & Güvenli",
    heroSubtitleEvdenEve:
      "Varsak, Kültür, Ahatlı, Sütçüler, Kepezaltı ve Gülveren mahallelerinde yüksek katlı bloklar ve yeni konut projeleri için sigortalı nakliyat.",
    heroSubtitleAsansorlu:
      "Kepez'deki toplu konut ve yüksek bloklarda 22. kata kadar ulaşan dış cephe asansörü ile zaman ve maliyet avantajı sağlayan taşıma.",
    neighborhoods: ["Varsak", "Kültür", "Ahatlı", "Sütçüler", "Kepezaltı", "Gülveren", "Dokuma", "Özgürlük", "Şafak"],
    buildingRealitiesTitle: "Kepez'de Toplu Konut Blokları, Yeni Projeler ve Geniş Alan Planlaması",
    buildingRealitiesParagraphs: [
      "Kepez, Antalya'nın yüzölçümü bakımından en büyük ve yeni konut projelerinin hızla arttığı ilçesidir. Kültür, Ahatlı, Gülveren ve Dokuma gibi bölgelerde yoğun apartman ve üniversite çevresi yerleşimleri bulunurken; Varsak, Sütçüler ve Kepezaltı mahallelerinde 10–15 katlı yeni toplu konut blokları öne çıkar. Bu geniş bloklarda aynı gün birden fazla dairenin taşınması bina içi asansörde uzun beklemelere yol açtığından dış cephe asansörü en verimli çözümdür.",
      "Kepez'in cadde ve sokakları genellikle araç konumlandırmasına elverişli olsa da, Varsak ve Sütçüler yönündeki mesafeler nedeniyle doğru araç hacminin seçilmesi tek seferde taşınma açısından kritik önem taşır. Büyük hacimli kapalı kasa araçlarımız sayesinde 3+1 ve 4+1 dairelerin tüm eşyaları ikinci bir sefere gerek kalmadan tek turda taşınır.",
      "Kültür ve Şafak mahallelerindeki öğrenci ve aile taşımalarında ekonomik, şeffaf ve zamanında teslimat odaklı çalışıyoruz. Her taşınma öncesi ücretsiz keşif yapılarak sabit fiyat garantisi verilir."
    ],
    asansorluRealitiesTitle: "Kepez'de Yüksek Bloklarda Dış Cephe Asansörü ile Hızlı Taşıma",
    asansorluRealitiesParagraphs: [
      "Kepez'deki yeni sitelerde kat yüksekliği fazla olduğu için merdiven taşımacılığı hem maliyetli hem de eşya güvenliği açısından risklidir. Mobil asansörümüz 22. kata kadar doğrudan balkon seviyesine çıkarak büyük beyaz eşyaları ve mobilyaları dakikalar içinde indirir.",
      "Bina girişlerinin geniş olması sayesinde asansör aracı cepheye tam açıyla yaklaşabilir ve ortalama 4 saat içinde tüm yükleme-boşaltma süreci tamamlanır."
    ],
    durationNote:
      "Kepez içi taşımalar araç erişiminin rahat olması sayesinde ortalama 3,5–5 saat içinde tamamlanır.",
    pricingNote:
      "Kepez'de fiyatlar daire büyüklüğü, Varsak/Sütçüler gibi mahalle mesafeleri ve dış cephe asansörü kullanımına göre belirlenir.",
    processSteps: [
      { title: "Ücretsiz Keşif & Araç Seçimi", detail: "Eşya hacmine göre tek seferde taşıma yapacak uygun kasa kapasiteli araç belirlenir." },
      { title: "Eksiksiz Paketleme & Demontaj", detail: "Tüm kırılacak eşyalar kolilenir, gardırop ve yataklar özenle sökülüp ambalajlanır." },
      { title: "Asansörlü & Sigortalı Taşıma", detail: "Yüksek katlardan dış cephe asansörüyle güvenli şekilde araca aktarım yapılır." },
      { title: "Kurulum & Teslimat", detail: "Yeni adreste tüm mobilyalar kurulur ve odalara yerleştirilir." },
    ],
    images: [
      { src: "/images/hero-trucks.png", alt: "Kepez toplu konut taşımacılığı için kapalı kasa nakliyat araçları", caption: "Tek seferde taşıma sağlayan geniş araç filosu" },
      { src: "/images/hero-real.jpg", alt: "Kepez yüksek katlı sitede mobil nakliyat asansörü", caption: "Kepez yüksek bloklarda 22. kata kadar asansör" },
      { src: "/images/altintas-evden-eve.jpg", alt: "Kepez Varsak ve Sütçüler evden eve nakliyat hizmeti", caption: "Sigortalı ve planlı eşya yerleştirme" },
      { src: "/images/antalya-asansorlu-nakliyat.jpeg", alt: "Kepez mobilya söküm ve ambalajlama ekibi", caption: "Uzman marangozluk ve ambalajlama desteği" },
    ],
    evdenEveFaqs: [
      { question: "Kepez Varsak ve Sütçüler'e ekstra yol ücreti alınıyor mu?", answer: "Hayır, tüm Kepez mahalleleri standart Antalya şehir içi hizmet alanımız içindedir; mesafe keşif sırasında toplam fiyata net olarak yansıtılır." },
      { question: "Kepez evden eve nakliyat fiyatları nasıl belirlenir?", answer: "Eşya hacmi, kat yüksekliği, asansör gereksinimi ve taşınma mesafesine göre ücretsiz keşif sonrası sabit fiyat verilir." },
      { question: "Kültür Mahallesi'nde 1+1 öğrenci evi taşıması yapıyor musunuz?", answer: "Evet, 1+1 ve parça eşya taşımaları için ekonomik ve hızlı ekip yönlendirmesi yapıyoruz." },
      { question: "Yüksek katlı Kepez bloklarında asansör kurulumu mümkün mü?", answer: "Evet, çoğu blokta cephe mesafesi asansör kurulumu için son derece uygundur." },
      { question: "Taşıma günü fiyat değişir mi?", answer: "Keşif veya doğru bilgi paylaşımı sonrası verilen sabit fiyat taşınma günü kesinlikle değişmez." },
    ],
    asansorluFaqs: [
      { question: "Kepez'de asansörlü nakliyat süreyi ne kadar kısaltır?", answer: "Klasik taşımaya göre süreyi yarı yarıya kısaltır; 3+1 daire yüklemesi yaklaşık 1,5–2 saatte biter." },
      { question: "Yeni yapılan binalarda inşaat asansörü yoksa hizmet veriyor musunuz?", answer: "Evet, yeni teslim edilen sitelerde bina asansörü aktif olmasa bile dış cephe asansörümüzle sorunsuz taşıma yapıyoruz." },
      { question: "Asansör kiralama ücretine operatör dahil mi?", answer: "Evet, tüm kiralama hizmetlerimiz uzman operatörümüzle birlikte verilir." },
      { question: "Kepez'de aynı gün mobil asansör kiralayabilir miyim?", answer: "Müsaitlik durumunda aynı gün içinde adresinize yönlendirme yapıyoruz." },
      { question: "Ağır beyaz eşyalar ve çelik kasalar asansörle taşınabilir mi?", answer: "Platformumuz 300–400 kg kapasitelidir; büyük buzdolabı ve çamaşır makinelerini güvenle taşır." },
    ],
  },

  dosemealti: {
    key: "dosemealti",
    name: "Döşemealtı",
    evdenEveSlug: "dosemealti-evden-eve-nakliyat",
    asansorluSlug: "dosemealti-asansorlu-nakliyat",
    heroTitleEvdenEve: "Döşemealtı Evden Eve Nakliyat — Villa & Müstakil Ev Uzmanı",
    heroTitleAsansorlu: "Döşemealtı Asansörlü Nakliyat — Büyük Hacimli & Güvenli Taşıma",
    heroSubtitleEvdenEve:
      "Yeniköy, Yeşilbayır, Çıplaklı, Nebiler ve Düzlerçamı mahallelerinde villa, dubleks ve geniş metrekareli konutlar için sigortalı nakliyat.",
    heroSubtitleAsansorlu:
      "Döşemealtı'ndaki çok katlı villalar ve yeni konut projelerinde ağır mobilya ve bahçe eşyaları için profesyonel mobil asansör desteği.",
    neighborhoods: ["Yeniköy", "Yeşilbayır", "Çıplaklı", "Nebiler", "Düzlerçamı", "Bahçeyaka", "Altınkale", "Yağca"],
    buildingRealitiesTitle: "Döşemealtı'nda Villa, Dubleks ve Geniş Konut Taşımacılığı",
    buildingRealitiesParagraphs: [
      "Döşemealtı, Antalya'nın villa, tripleks ve geniş metrekareli site konutlarının yoğunlaştığı ilçesidir. Yeniköy, Yeşilbayır, Altınkale ve Düzlerçamı bölgelerindeki evlerde eşya hacmi standart şehir dairelerine göre çok daha fazladır; büyük köşe takımları, ahşap yemek masaları, çok kapılı gardıroplar, fitness aletleri ve bahçe mobilyaları özel ekipman ve geniş araç gerektirir.",
      "Döşemealtı'ndaki villaların iç merdivenleri genellikle ahşap, mermer veya cam korkuluklu olduğu için ağır eşyaların iç merdivenden indirilmesi hem yapıya hem de eşyaya zarar verme riski taşır. Bu yapılarda üst kat teraslarına veya geniş pencerelere dış cephe asansörü kurarak iç merdivenleri hiç kullanmadan taşıma yapıyoruz.",
      "İlçenin Antalya merkeze olan mesafesi nedeniyle tek seferde tüm eşyayı alabilecek yüksek hacimli kapalı kasa araçlar ve 5–6 kişilik deneyimli ekiplerle çalışıyoruz. Tüm villa ve konut taşımalarımız sözleşmeli ve yüksek teminatlı sigorta kapsamındadır."
    ],
    asansorluRealitiesTitle: "Döşemealtı'nda Teras ve Üst Katlar İçin Mobil Asansör Çözümü",
    asansorluRealitiesParagraphs: [
      "Döşemealtı'nda geniş bahçe girişleri araç konumlandırması için büyük avantaj sağlar; ancak çim alanlara veya süs havuzlarına zarar vermemek için kurulum noktası önceden planlanır.",
      "Özellikle Çıplaklı ve Yeniköy'deki yeni çok katlı siteler ile Yeşilbayır'daki tripleks villalarda 22. kata kadar ulaşan mobil asansörümüzle ağır eşyalar dakikalar içinde araca yüklenir."
    ],
    durationNote:
      "Döşemealtı'nda standart daireler 4–5 saatte, büyük 4+1 ve villa taşımaları ise paketleme ve montaj dahil 6–8 saatte tamamlanır.",
    pricingNote:
      "Döşemealtı nakliyat fiyatları villa/daire eşya hacmi, ekip sayısı, özel ambalajlama ve merkeze olan mesafeye göre ücretsiz keşifle netleştirilir.",
    processSteps: [
      { title: "Villa & Hacim Keşfi", detail: "Eşya miktarı, bahçe/teras girişleri ve gerekli araç kapasitesi yerinde tespit edilir." },
      { title: "Özel Ambalaj & Marangozluk", detail: "Değerli ahşap mobilyalar, avizeler ve beyaz eşyalar özel koruma malzemeleriyle sarılır." },
      { title: "Asansörlü veya Kontrollü Yükleme", detail: "İç merdivenlere zarar vermeden teras/balkondan asansörle güvenli indirme yapılır." },
      { title: "Oda Bazlı Kurulum", detail: "Yeni evinizde her oda planına göre mobilyalar monte edilip yerleştirilir." },
    ],
    images: [
      { src: "/images/altintas-evden-eve.jpg", alt: "Döşemealtı Yeşilbayır villa ve geniş konut evden eve nakliyat", caption: "Villa ve geniş konutlara özel ekip planlaması" },
      { src: "/images/hero-real.jpg", alt: "Döşemealtı çok katlı konutta mobil asansör kurulumu", caption: "İç merdiven riskini ortadan kaldıran dış cephe asansörü" },
      { src: "/images/hero-trucks.png", alt: "Döşemealtı yüksek hacimli kapalı kasa nakliye kamyonu", caption: "Geniş hacimli eşyalar için büyük kasa araçlar" },
      { src: "/images/project-lift.png", alt: "Döşemealtı operatörlü mobil yük asansörü", caption: "Hassas kontrollü mobil asansör sistemi" },
    ],
    evdenEveFaqs: [
      { question: "Döşemealtı'ndaki 3 katlı villalarda eşyalar nasıl taşınır?", answer: "İç merdivenlerin zarar görmemesi için uygun olan üst kat balkon veya teraslara dış cephe asansörü kurarak taşıma yapıyoruz." },
      { question: "Büyük villa eşyaları tek araca sığar mı?", answer: "Ücretsiz keşif sonrası eşya hacmine göre büyük kasa araç veya gerekirse çift araç planlaması yaparak tek seferde taşıyoruz." },
      { question: "Döşemealtı evden eve nakliyat fiyatları nasıl belirlenir?", answer: "Daire ve villa taşımalarında eşya hacmi, ekip sayısı ve mesafeye göre ücretsiz keşif sonrası sabit fiyat belirlenir." },
      { question: "Bahçe mobilyaları, saksılar ve spor aletleri de taşınıyor mu?", answer: "Evet, tüm bahçe mobilyaları, koşu bandı gibi spor ekipmanları ve depo eşyaları da sökülüp sarılarak taşınır." },
      { question: "Döşemealtı'ndan Antalya merkeze veya şehir dışına taşıma yapıyor musunuz?", answer: "Evet, hem Antalya içi tüm ilçelere hem de Türkiye'nin 81 iline sigortalı nakliyat hizmeti sunuyoruz." },
    ],
    asansorluFaqs: [
      { question: "Villa bahçesine asansör aracı girebilir mi?", answer: "Bahçe kapısı ve zemin uygunluğu keşifte kontrol edilir; uygun sert zemin varsa bahçe içinden doğrudan kurulum yapılır." },
      { question: "Döşemealtı Çıplaklı'daki yeni sitelere asansörlü taşıma yapıyor musunuz?", answer: "Evet, Çıplaklı ve Yeniköy'deki tüm yüksek katlı sitelere aynı gün hizmet veriyoruz." },
      { question: "Asansörle piyano veya ağır mermer masa taşınabilir mi?", answer: "Özel askı ve dengeleme aparatlarıyla yüksek ağırlıktaki eşyalar güvenle taşınır." },
      { question: "Döşemealtı mobil asansör kiralama ücreti neye göre belirlenir?", answer: "Mesafe, kat durumu ve kurulum süresine göre operatörlü olarak net fiyatlandırılır." },
      { question: "Kurulum sırasında bahçe peyzajı zarar görür mü?", answer: "Hayır, kurulum alanı peyzajdan uzak, sert zemin üzerinde koruyucu takozlarla sabitlenir." },
    ],
  },

  aksu: {
    key: "aksu",
    name: "Aksu",
    evdenEveSlug: "aksu-evden-eve-nakliyat",
    asansorluSlug: "aksu-asansorlu-nakliyat",
    heroTitleEvdenEve: "Aksu Evden Eve Nakliyat — Altıntaş & Site Taşıma Uzmanı",
    heroTitleAsansorlu: "Aksu Asansörlü Nakliyat — Altıntaş Yeni Siteler İçin Hızlı Çözüm",
    heroSubtitleEvdenEve:
      "Altıntaş, Kemerağzı, Kurşunlu, Pınarlı, Çalkaya ve Macun mahallelerinde yeni teslim edilen siteler ve konutlar için sigortalı, asansörlü nakliyat.",
    heroSubtitleAsansorlu:
      "Aksu ve Altıntaş'taki yeni konut projelerinde bina asansörünü koruyan, 22. kata kadar ulaşan operatörlü dış cephe asansörü hizmeti.",
    neighborhoods: ["Altıntaş", "Kemerağzı", "Kurşunlu", "Pınarlı", "Çalkaya", "Macun", "Güzelyurt", "Soğucaksu"],
    buildingRealitiesTitle: "Aksu ve Altıntaş'ta Yeni Site Teslimleri ve Taşıma Planlaması",
    buildingRealitiesParagraphs: [
      "Aksu ilçesi, özellikle Altıntaş ve Kemerağzı bölgelerindeki hızlı konut gelişimiyle Antalya'nın en hareketli taşınma noktalarından biridir. Yeni teslim edilen lüks sitelerde yönetimler sıfır bina asansörlerinin çizilmemesi ve hasar görmemesi için eşya taşınmasını yasaklamakta veya yalnızca dış cephe asansörü kullanımına izin vermektedir. Azer Asansör olarak Altıntaş'taki tüm site kurallarına uygun, sıfır temaslı dış cephe asansörlü taşıma sunuyoruz.",
      "Altıntaş bölgesinde devam eden çevre yolları ve inşaat trafiği nedeniyle nakliye aracının site girişine ulaşım saati büyük önem taşır. Sabah erken saatte yapılan planlamayla hem site güvenlik prosedürleri hızlıca tamamlanır hem de kurulum en uygun cephede yapılır.",
      "Pınarlı, Çalkaya, Macun ve Kurşunlu mahallelerindeki müstakil ev ve apartman taşımalarında ise geniş ekipmanlarımızla paketleme, marangozluk ve sigortalı taşıma hizmetini anahtar teslim olarak veriyoruz."
    ],
    asansorluRealitiesTitle: "Altıntaş ve Aksu'da Sıfır Binalar İçin Zorunlu Asansör Desteği",
    asansorluRealitiesParagraphs: [
      "Yeni teslim edilen dairelerde hem sıfır mobilyaların çıkarılması hem de eski evden gelen eşyaların içeri alınması sırasında duvar ve kapı kasalarının korunması gerekir. Dış cephe asansörümüz sayesinde tüm eşyalar doğrudan balkon veya terastan içeri alınır.",
      "22. kata kadar ulaşan sistemimizle Altıntaş ve Kemerağzı'ndaki en yüksek rezidans bloklarına bile 15–20 dakikada kurulum yaparak hizmet veriyoruz."
    ],
    durationNote:
      "Aksu ve Altıntaş içi taşımalar site giriş prosedürleri dahil ortalama 4–5 saat içinde tamamlanır.",
    pricingNote:
      "Aksu evden eve nakliyat fiyatları mahalle mesafesi, kat sayısı ve dış cephe asansörü gereksinimine göre ücretsiz keşifle netleşir.",
    processSteps: [
      { title: "Site & Cephe Uygunluk Kontrolü", detail: "Altıntaş ve Kemerağzı sitelerindeki güvenlik ve dış cephe kurulum noktaları önceden belirlenir." },
      { title: "Koruyucu Ambalajlama", detail: "Sıfır duvar ve parkelere zarar vermemek için tüm eşya ayakları ve köşeleri özel olarak sarılır." },
      { title: "Dış Cepheden Asansörlü Aktarım", detail: "Bina içi asansör kullanılmadan, doğrudan balkondan kontrollü yükleme ve boşaltma yapılır." },
      { title: "Montaj & Son Kontrol", detail: "Mobilyalar kurulur, beyaz eşyalar yerleştirilir ve hasarsız teslimat tamamlanır." },
    ],
    images: [
      { src: "/images/altintas-evden-eve.jpg", alt: "Aksu Altıntaş yeni sitede asansörlü evden eve nakliyat", caption: "Altıntaş yeni sitelerde sıfır bina uyumlu taşıma" },
      { src: "/images/hero-real.jpg", alt: "Aksu Kemerağzı dış cephe mobil asansör kurulumu", caption: "22. kata kadar hızlı dış cephe kurulumu" },
      { src: "/images/antalya-asansorlu-nakliyat.jpeg", alt: "Aksu eşya paketleme ve koruma hizmeti", caption: "Sıfır daireler için ekstra özenli paketleme" },
      { src: "/images/hero-trucks.png", alt: "Aksu nakliyat araç filosu", caption: "Sigortalı ve kapalı kasa nakliye araçları" },
    ],
    evdenEveFaqs: [
      { question: "Altıntaş'taki yeni siteler bina asansörüyle eşya taşınmasına izin veriyor mu?", answer: "Çoğu yeni site yönetimi bina içi asansörleri korumak için dış cephe asansörü şartı koşar. Biz de doğrudan dış cephe asansörüyle taşıma yapıyoruz." },
      { question: "Kemerağzı ve Kundu sınırındaki sitelere aynı gün hizmet var mı?", answer: "Evet, müsaitlik durumunda aynı gün içinde keşif ve asansörlü taşıma planlaması yapabiliyoruz." },
      { question: "Aksu evden eve nakliyat fiyatları nasıl belirlenir?", answer: "Mahalle mesafesi, kat sayısı ve dış cephe asansörü gereksinimine göre ücretsiz keşif sonrası net fiyat sunulur." },
      { question: "Kurşunlu ve Pınarlı mahallelerine de hizmet veriyor musunuz?", answer: "Evet, Altıntaş'tan Kurşunlu'ya, Pınarlı'dan Çalkaya'ya kadar Aksu'nun tüm mahallelerinde aktif hizmet veriyoruz." },
      { question: "Yeni dairenin parke ve duvarlarının çizilmemesi için ne yapıyorsunuz?", answer: "Mobilya ayakları keçe ve balonlu naylonla sarılır, eşyalar balkon üzerinden doğrudan odalara alınır." },
    ],
    asansorluFaqs: [
      { question: "Altıntaş'ta sadece dış cephe asansörü kiralayabilir miyim?", answer: "Evet, kendi aracınızla veya farklı bir nakliyeciyle geliyorsanız operatörlü mobil asansör kiralayabilirsiniz." },
      { question: "İnşaatı yeni bitmiş sitelerde zemin asansör kurulumuna uygun mu?", answer: "Keşif sırasında zemin sertliği kontrol edilir, gerekirse özel destek plakaları ile güvenli kurulum sağlanır." },
      { question: "Asansör kurulumu ne kadar sürer?", answer: "Araç cepheye yanaştıktan sonra ortalama 15–20 dakikada kurulum tamamlanır." },
      { question: "Aksu mobil asansör kiralama fiyatları neye göre değişir?", answer: "Kat yüksekliği ve çalışma süresine göre belirlenir; telefon veya WhatsApp üzerinden hızlı teklif alabilirsiniz." },
      { question: "Yüksek katlı bloklarda rüzgârda asansör güvenli mi?", answer: "Evet, hidrolik sistemlerimiz denge ve rüzgâr güvenlik limitlerine uygun olarak operatör kontrolünde çalıştırılır." },
    ],
  },
};

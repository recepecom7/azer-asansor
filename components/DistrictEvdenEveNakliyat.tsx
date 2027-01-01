import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FAQ } from "@/components/FAQ";
import { Button } from "@/components/Button";
import { Breadcrumb, BreadcrumbItem } from "@/components/Breadcrumb";
import { QuickQuoteForm } from "@/components/QuickQuoteForm";
import { PricingGuide } from "@/components/PricingGuide";
import { ServiceSchema } from "@/components/ServiceSchema";
import { DISTRICTS_DATA, DistrictData } from "@/data/districts";
import { PlaceReview } from "@/lib/googlePlaces";
import {
  Phone,
  MessageCircle,
  Truck,
  ArrowUpCircle,
  Package,
  Briefcase,
  MapPin,
  Star,
  Clock,
  CheckCircle2,
} from "lucide-react";

const services = [
  { label: "Evden Eve Nakliyat", href: "/antalya-evden-eve-nakliyat", icon: Truck },
  { label: "Asansörlü Taşıma", href: "/antalya-asansorlu-nakliyat", icon: ArrowUpCircle },
  { label: "Paketleme & Montaj", href: "/antalya-evden-eve-nakliyat#paketleme", icon: Package },
  { label: "Ofis Taşıma", href: "/antalya-ofis-tasima", icon: Briefcase },
];

export interface DistrictEvdenEveNakliyatProps {
  districtKey: DistrictData["key"];
  rating: number;
  reviewCount: number;
  reviews: PlaceReview[];
}

export function DistrictEvdenEveNakliyat({
  districtKey,
  rating,
  reviewCount,
  reviews,
}: DistrictEvdenEveNakliyatProps) {
  const data = DISTRICTS_DATA[districtKey];
  const pageUrl = `https://www.azerasansor.com/${data.evdenEveSlug}`;

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Anasayfa", href: "/" },
    { label: "Hizmet Bölgeleri", href: "/antalya-hizmet-bolgeleri" },
    { label: `${data.name} Evden Eve Nakliyat`, href: `/${data.evdenEveSlug}` },
  ];

  const heroImage = data.images[0];
  const galleryImages = data.images.slice(1);

  return (
    <main className="min-h-screen bg-brand-beige">
      <ServiceSchema
        id={`service-schema-${data.evdenEveSlug}`}
        name={`${data.name} Evden Eve Nakliyat`}
        serviceType="Evden Eve Nakliyat"
        url={pageUrl}
        description={data.heroSubtitleEvdenEve}
        areaServed={[data.name, ...data.neighborhoods.slice(0, 5), "Antalya"]}
        rating={rating}
        reviewCount={reviewCount}
      />
      <Header />
      <Breadcrumb items={breadcrumbItems} schemaId={`breadcrumb-schema-${data.evdenEveSlug}`} />

      {/* ABOVE-THE-FOLD HERO + INSTANT CALLBACK FORM */}
      <section className="relative bg-brand-black text-white border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            className="object-cover object-center opacity-35"
            sizes="100vw"
            priority
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/85 to-black/70" />
        </div>

        <div className="container mx-auto px-4 py-8 md:py-14 relative z-10 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-brand-yellow font-semibold text-sm md:text-base mb-2">
                {data.name} · Sigortalı &amp; 22. Kata Kadar Asansörlü Taşıma
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
                {data.heroTitleEvdenEve}
              </h1>
              <p className="text-gray-200 text-base md:text-lg leading-relaxed mb-5">
                {data.heroSubtitleEvdenEve}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm md:text-base text-gray-100 mb-5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
                  Sözleşmeli &amp; Sigortalı Taşımacılık
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
                  22. Kata Kadar Dış Cephe Asansörü
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
                  Ambalajlama &amp; Marangozluk Dahil
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
                  Ücretsiz Keşif &amp; Sabit Fiyat
                </li>
              </ul>
              <p className="text-sm text-gray-300">
                ⭐ {rating.toFixed(1)} Google puanı · {reviewCount}+ gerçek müşteri yorumu
              </p>
            </div>

            <div className="lg:col-span-5">
              <QuickQuoteForm
                defaultDistrict={data.name}
                pageContext={`${data.name} Evden Eve Nakliyat`}
                ctaPosition="hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRANSPARENT PRICING & TRUST STRIP */}
      <PricingGuide district={data.name} customNote={data.pricingNote} />

      {/* LOCAL REALITIES & LOGISTICS */}
      <section className="py-12 md:py-16 bg-brand-black text-white">
        <div className="container mx-auto px-4 max-w-6xl space-y-6">
          <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-5 text-white">
              {data.buildingRealitiesTitle}
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed text-base md:text-lg">
              {data.buildingRealitiesParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-3 bg-[#111827] border border-brand-yellow/25 rounded-xl p-4">
              <Clock className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
              <p className="text-sm md:text-base text-gray-200">
                <strong className="text-white">Tahmini Taşıma Süresi:</strong> {data.durationNote}
              </p>
            </div>
          </div>

          <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-5 text-white">
              {data.asansorluRealitiesTitle}
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed text-base md:text-lg">
              {data.asansorluRealitiesParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-5 text-sm md:text-base text-gray-300">
              Sadece mobil asansör kiralamak veya yüksek kat operasyon detaylarını incelemek için{" "}
              <Link href={`/${data.asansorluSlug}`} className="text-brand-yellow font-semibold hover:underline">
                {data.name} Asansörlü Nakliyat
              </Link>{" "}
              sayfamızı da ziyaret edebilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* VISUAL GALLERY (3 ADDITIONAL OPTIMIZED IMAGES) */}
      <section className="py-10 bg-[#0b111e] text-white border-y border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            {data.name} Nakliyat Operasyonlarımızdan Kareler
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {galleryImages.map((img) => (
              <figure key={img.src} className="bg-gray-900 border border-white/10 rounded-2xl overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={533}
                  className="w-full h-52 object-cover"
                />
                <figcaption className="p-4 text-sm text-gray-300">{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* STEP-BY-STEP PROCESS */}
      <section className="py-12 md:py-16 bg-brand-black text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            {data.name} Evden Eve Nakliyat Süreci Nasıl İşler?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.processSteps.map((step, index) => (
              <div key={step.title} className="bg-gray-900 border border-white/10 rounded-2xl p-6">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-yellow text-brand-black font-bold text-sm mb-3">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES & NEIGHBORHOODS */}
      <section className="py-10 md:py-14 bg-brand-black text-white border-t border-white/10">
        <div className="container mx-auto px-4 max-w-6xl space-y-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              {data.name}&apos;da Sunduğumuz Hizmetler
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-brand-yellow/40 transition"
                >
                  <service.icon className="w-6 h-6 text-brand-yellow mb-3" />
                  <p className="text-white font-semibold">{service.label}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              {data.name}&apos;da Hizmet Verdiğimiz Mahalleler
            </h2>
            <p className="text-gray-300 mb-5">
              {data.name} ilçesinin tüm mahalle ve sitelerinde aynı gün ücretsiz keşif ve sigortalı taşıma ekibimiz aktiftir:
            </p>
            <div className="flex flex-wrap gap-3">
              {data.neighborhoods.map((neighborhood) => (
                <span
                  key={neighborhood}
                  className="inline-flex items-center gap-2 bg-[#111827] border border-white/10 rounded-full px-4 py-2 text-sm text-gray-200"
                >
                  <MapPin className="w-4 h-4 text-brand-yellow" />
                  {neighborhood}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-12 md:py-16 bg-brand-black text-white border-t border-gray-800">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Müşterilerimiz Ne Diyor?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.slice(0, 4).map((review) => (
              <div key={review.author} className="bg-gray-900 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-1 text-brand-yellow mb-3" aria-label="5 yıldız değerlendirme">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed mb-3">&ldquo;{review.text}&rdquo;</p>
                <p className="text-white font-semibold">{review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ
        faqs={data.evdenEveFaqs}
        schemaId={`faq-${data.evdenEveSlug}`}
        title={`${data.name} Nakliyat`}
        highlight="Sık Sorulan Sorular"
        defaultOpenIndex={0}
      />

      {/* FINAL CTA */}
      <section className="py-12 bg-brand-black text-white border-t border-white/10">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {data.name}&apos;da Evden Eve Nakliyat İçin Hemen Fiyat Alın
          </h2>
          <p className="text-gray-300 mb-6">
            Ücretsiz keşif ve sabit fiyat garantisi için ekibimize hemen ulaşın.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a data-cta-location="final_cta" href="tel:+905424669631">
              <Button variant="primary">
                <Phone className="w-5 h-5 mr-2" />
                Hemen Ara · 0542 466 96 31
              </Button>
            </a>
            <a
              data-cta-location="final_cta"
              href={`https://wa.me/905424669631?text=${encodeURIComponent(
                `Merhaba, ${data.name} evden eve nakliyat için fiyat teklifi almak istiyorum.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="whatsapp">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp&apos;tan Fiyat Al
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

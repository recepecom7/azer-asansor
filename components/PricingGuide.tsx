import { CheckCircle2, ShieldCheck, Truck, FileText, ArrowUpCircle } from "lucide-react";

interface PricingGuideProps {
  district?: string;
  customNote?: string;
}

const PRICING_ROWS = [
  {
    type: "1+1 Daire Taşıma",
    price: "9.500 TL'den başlayan fiyatlar",
    details: "Ambalajlama, marangozluk, sigortalı taşıma",
  },
  {
    type: "2+1 Daire Taşıma",
    price: "13.500 TL'den başlayan fiyatlar",
    details: "Tam paketleme, söküm-kurulum, sigortalı taşıma",
  },
  {
    type: "3+1 Daire Taşıma",
    price: "17.500 TL'den başlayan fiyatlar",
    details: "Geniş araç, 4–5 kişilik ekip, dış cephe asansörü opsiyonu",
  },
  {
    type: "Mobil Asansör Kiralama",
    price: "3.500 TL'den başlayan fiyatlar",
    details: "22. kata kadar operatörlü kurulum ve saatlik/günlük hizmet",
  },
];

const INCLUDED_ITEMS = [
  "Sözleşmeli & Sigortalı Taşımacılık",
  "Balonlu Naylon & Kraft Ambalajlama",
  "Mobilya Söküm ve Kurulum (Marangozluk)",
  "22. Kata Kadar Dış Cephe Asansörü",
];

export function PricingGuide({ district = "Antalya", customNote }: PricingGuideProps) {
  return (
    <section className="py-12 md:py-16 bg-[#0b111e] text-white border-y border-white/10">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Trust Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          <div className="flex items-center gap-3 bg-gray-900/90 border border-white/10 rounded-xl p-4">
            <ShieldCheck className="w-6 h-6 text-brand-yellow shrink-0" />
            <div>
              <p className="text-sm font-bold text-white">Sözleşmeli &amp; Sigortalı Taşımacılık</p>
              <p className="text-xs text-gray-400">Eşyalarınız taşıma süresince güvence altında</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-gray-900/90 border border-white/10 rounded-xl p-4">
            <ArrowUpCircle className="w-6 h-6 text-brand-yellow shrink-0" />
            <div>
              <p className="text-sm font-bold text-white">22. Kata Kadar Mobil Asansör</p>
              <p className="text-xs text-gray-400">15–20 dakikada kurulum, sıfır bina hasarı</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-gray-900/90 border border-white/10 rounded-xl p-4">
            <FileText className="w-6 h-6 text-brand-yellow shrink-0" />
            <div>
              <p className="text-sm font-bold text-white">Ücretsiz Keşif &amp; Sabit Fiyat</p>
              <p className="text-xs text-gray-400">Taşınma günü sürpriz ek ücret çıkmaz</p>
            </div>
          </div>
        </div>

        {/* Pricing Table */}
        <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-yellow mb-2">
                Şeffaf Fiyatlandırma
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {district} 2026 Ortalama Nakliyat Fiyat Rehberi
              </h2>
            </div>
            <p className="text-xs text-gray-400 max-w-md">
              {customNote ||
                "Belirtilen rakamlar şehir içi standart başlangıç fiyatlarıdır; kat sayısı, mesafe ve asansör gereksinimine göre ücretsiz keşif sonrası netleşir."}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-gray-400">
                  <th className="py-3 pr-4">Hizmet / Daire Tipi</th>
                  <th className="py-3 px-4">Başlangıç Fiyatı</th>
                  <th className="py-3 pl-4 hidden sm:table-cell">Fiyata Dahil Hizmetler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {PRICING_ROWS.map((row) => (
                  <tr key={row.type} className="hover:bg-white/[0.02]">
                    <td className="py-4 pr-4 font-semibold text-white">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-brand-yellow shrink-0" />
                        <span>{row.type}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 sm:hidden">{row.details}</p>
                    </td>
                    <td className="py-4 px-4 font-bold text-brand-yellow whitespace-nowrap">
                      {row.price}
                    </td>
                    <td className="py-4 pl-4 text-gray-300 hidden sm:table-cell">{row.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {INCLUDED_ITEMS.map((item) => (
              <div key={item} className="flex items-center gap-2 text-xs md:text-sm text-gray-200">
                <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

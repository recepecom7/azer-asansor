import { CheckCircle2, ShieldCheck, Truck, FileText, ArrowUpCircle } from "lucide-react";

interface PricingGuideProps {
  district?: string;
  customNote?: string;
}

const SERVICE_SCOPES = [
  {
    type: "1+1 Daire Taşıma",
    scope: "Ücretsiz Keşif & Net Fiyat",
    details: "Ambalajlama, marangozluk, sigortalı taşıma",
  },
  {
    type: "2+1 Daire Taşıma",
    scope: "Ücretsiz Keşif & Net Fiyat",
    details: "Tam paketleme, söküm-kurulum, sigortalı taşıma",
  },
  {
    type: "3+1 Daire Taşıma",
    scope: "Ücretsiz Keşif & Net Fiyat",
    details: "Geniş araç, 4–5 kişilik ekip, dış cephe asansörü opsiyonu",
  },
  {
    type: "Mobil Asansör Kiralama",
    scope: "Saatlik / Günlük Planlama",
    details: "22. kata kadar operatörlü kurulum ve güvenli yükleme",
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

        {/* Service Scope & Pricing Factors Table */}
        <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-yellow mb-2">
                Şeffaf Hizmet Kapsamı
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {district} Nakliyat Hizmet Kapsamı &amp; Fiyatlandırma
              </h2>
            </div>
            <p className="text-xs text-gray-400 max-w-md">
              {customNote ||
                "Fiyatlar daire büyüklüğü, kat sayısı, mesafe ve asansör gereksinimine göre ücretsiz keşif sonrası sabit olarak belirlenir."}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-gray-400">
                  <th className="py-3 pr-4">Hizmet / Daire Tipi</th>
                  <th className="py-3 px-4">Teklif Modeli</th>
                  <th className="py-3 pl-4 hidden sm:table-cell">Hizmete Dahil Olanlar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {SERVICE_SCOPES.map((row) => (
                  <tr key={row.type} className="hover:bg-white/[0.02]">
                    <td className="py-4 pr-4 font-semibold text-white">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-brand-yellow shrink-0" />
                        <span>{row.type}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 sm:hidden">{row.details}</p>
                    </td>
                    <td className="py-4 px-4 font-semibold text-brand-yellow whitespace-nowrap">
                      {row.scope}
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

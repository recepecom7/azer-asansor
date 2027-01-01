import { Phone, MessageCircle } from "lucide-react";

const PHONE_HREF = "tel:+905424669631";
const WHATSAPP_HREF =
  "https://wa.me/905424669631?text=Merhaba%2C%20Antalya%20nakliyat%20i%C3%A7in%20h%C4%B1zl%C4%B1%20fiyat%20teklifi%20almak%20istiyorum.";

export function MobileStickyCTA() {
  return (
    <>
      {/* Spacer so content isn't hidden behind the fixed bar (mobile only). */}
      <div className="md:hidden h-24" aria-hidden="true" />

      <div className="md:hidden fixed inset-x-0 bottom-0 z-50">
        <div className="border-t border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 shadow-[0_-4px_20px_rgba(0,0,0,0.12)]">
          <div
            className="mx-auto max-w-5xl px-3 pt-2 pb-2"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.5rem)" }}
          >
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-gray-700 mb-1.5">
              <span>7/24 Hızlı Hat:</span>
              <a
                data-cta-location="sticky_bar"
                href={PHONE_HREF}
                className="text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-2"
              >
                0542 466 96 31
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                data-cta-location="sticky_bar"
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow text-brand-black font-bold py-2.5 text-sm shadow-sm active:scale-[0.99] transition"
                aria-label="Hemen Ara 0542 466 96 31"
              >
                <Phone className="w-4 h-4" />
                Hemen Ara
              </a>
              <a
                data-cta-location="sticky_bar"
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 text-white font-bold py-2.5 text-sm shadow-sm active:scale-[0.99] transition"
                aria-label="WhatsApp Teklif Al"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Teklif
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

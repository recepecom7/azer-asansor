"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { Phone, MessageCircle, Loader2, CheckCircle2, XCircle, ShieldCheck } from "lucide-react";

const HOME_TYPES = [
  "1+1",
  "2+1",
  "3+1",
  "4+1 / Villa",
  "Ofis / Parça Eşya",
] as const;

const DISTRICTS = [
  "Antalya Merkez",
  "Konyaaltı",
  "Lara",
  "Muratpaşa",
  "Kepez",
  "Döşemealtı",
  "Aksu",
  "Kemer / Diğer",
] as const;

function formatTurkishPhoneInput(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("90") && digits.length > 10) {
    digits = "0" + digits.slice(2);
  }
  if (digits.startsWith("5")) {
    digits = "0" + digits;
  }
  digits = digits.slice(0, 11);

  if (digits.length <= 4) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  if (digits.length <= 9) return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 9)} ${digits.slice(9, 11)}`;
}

function isValidTurkishPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("05")) return true;
  if (digits.length === 10 && digits.startsWith("5")) return true;
  if (digits.length === 12 && digits.startsWith("905")) return true;
  return false;
}

function toE164TurkishPhone(raw: string): string {
  return `+90${raw.replace(/\D/g, "").slice(-10)}`;
}

interface QuickQuoteFormProps {
  defaultDistrict?: string;
  pageContext?: string;
  ctaPosition?: string;
}

export function QuickQuoteForm({
  defaultDistrict = "Antalya Merkez",
  pageContext = "Antalya Evden Eve Nakliyat",
  ctaPosition = "hero",
}: QuickQuoteFormProps) {
  const initialDistrict = DISTRICTS.includes(defaultDistrict as (typeof DISTRICTS)[number])
    ? defaultDistrict
    : "Antalya Merkez";

  const [homeType, setHomeType] = useState<string>("2+1");
  const [district, setDistrict] = useState<string>(initialDistrict);
  const [phone, setPhone] = useState<string>("");
  const [phoneError, setPhoneError] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  const isLoading = status === "loading";

  const whatsappMessage = encodeURIComponent(
    `Merhaba, ${pageContext} (${district} - ${homeType}) için hızlı fiyat teklifi almak istiyorum.`
  );
  const whatsappHref = `https://wa.me/905424669631?text=${whatsappMessage}`;

  function handlePhoneChange(e: ChangeEvent<HTMLInputElement>) {
    const formatted = formatTurkishPhoneInput(e.target.value);
    setPhone(formatted);
    if (phoneError && isValidTurkishPhone(formatted)) {
      setPhoneError("");
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!isValidTurkishPhone(phone)) {
      setPhoneError("Geçerli bir cep numarası girin (ör: 0532 111 22 33).");
      return;
    }

    setPhoneError("");
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `Hızlı Teklif (${homeType} - ${district})`,
          phone,
          note: `Sayfa: ${pageContext} | Ev Tipi: ${homeType} | Bölge: ${district}`,
        }),
      });
      const data = (await res.json()) as { success: boolean; message: string };

      if (data.success) {
        setStatus("success");
        setMessage("Talebiniz alındı! Ekibimiz 5 dakika içinde sizi arayacak.");

        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("set", "user_data", { phone_number: toE164TurkishPhone(phone) });
          window.gtag("event", "conversion", {
            send_to: "AW-18038829941/EpIOCPLj--AcEPXmyplD",
            value: 1.0,
            currency: "TRY",
          });
          window.gtag("event", "quote_form_submit", {
            event_category: "contact",
            page_location: window.location.href,
            cta_position: ctaPosition,
            home_type: homeType,
            district,
          });
        }

        if (typeof window !== "undefined" && window.posthog) {
          window.posthog.capture("quote_form_submitted", {
            cta_position: ctaPosition,
            home_type: homeType,
            district,
          });
        }

        setPhone("");
      } else {
        setStatus("error");
        setMessage(data.message || "Bir hata oluştu. Lütfen bizi doğrudan arayın.");
      }
    } catch {
      setStatus("error");
      setMessage("Bağlantı hatası. Lütfen 0542 466 96 31 numarasından bize ulaşın.");
    }
  }

  return (
    <div className="bg-[#0D172B]/95 backdrop-blur-md border border-brand-yellow/40 rounded-2xl p-5 md:p-6 shadow-2xl text-white">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-brand-yellow">
            Ücretsiz Hızlı Fiyat Teklifi
          </p>
          <h2 className="text-lg md:text-xl font-bold text-white leading-snug">
            5 Dakikada Sizi Arayalım
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-green-500/15 border border-green-500/30 px-2.5 py-1 text-[11px] font-semibold text-green-400 shrink-0">
          <ShieldCheck className="w-3.5 h-3.5" />
          Sigortalı
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor={`home-type-${ctaPosition}`} className="block text-[11px] font-semibold uppercase tracking-wide text-gray-300 mb-1">
              Ev Tipi
            </label>
            <select
              id={`home-type-${ctaPosition}`}
              value={homeType}
              onChange={(e) => setHomeType(e.target.value)}
              disabled={isLoading}
              className="w-full rounded-xl border border-white/15 bg-[#16223f] px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow"
            >
              {HOME_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`district-${ctaPosition}`} className="block text-[11px] font-semibold uppercase tracking-wide text-gray-300 mb-1">
              Taşınma Bölgesi
            </label>
            <select
              id={`district-${ctaPosition}`}
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              disabled={isLoading}
              className="w-full rounded-xl border border-white/15 bg-[#16223f] px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow"
            >
              {DISTRICTS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`phone-${ctaPosition}`} className="block text-[11px] font-semibold uppercase tracking-wide text-gray-300 mb-1">
            Telefon Numaranız
          </label>
          <input
            id={`phone-${ctaPosition}`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0532 111 22 33"
            value={phone}
            onChange={handlePhoneChange}
            disabled={isLoading}
            className="w-full rounded-xl border border-white/15 bg-[#16223f] px-3.5 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow"
          />
          {phoneError && <p className="mt-1 text-xs text-red-400">{phoneError}</p>}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-yellow text-brand-black font-bold py-3 px-4 text-sm md:text-base hover:bg-yellow-400 transition disabled:opacity-60 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Gönderiliyor...
            </>
          ) : (
            "Hemen Ücretsiz Fiyat Al"
          )}
        </button>

        {status === "success" && (
          <div className="flex items-start gap-2 rounded-xl bg-green-500/15 border border-green-500/30 p-3 text-xs text-green-300">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        {status === "error" && (
          <div className="flex items-start gap-2 rounded-xl bg-red-500/15 border border-red-500/30 p-3 text-xs text-red-300">
            <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}
      </form>

      <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
        <a
          data-cta-location={ctaPosition}
          href="tel:+905424669631"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold py-2.5 px-3 text-xs sm:text-sm transition"
        >
          <Phone className="w-4 h-4 text-brand-yellow" />
          Hemen Ara
        </a>
        <a
          data-cta-location={ctaPosition}
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 px-3 text-xs sm:text-sm transition"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp Fiyat Al
        </a>
      </div>
    </div>
  );
}

import { Metadata } from "next";
import { DistrictEvdenEveNakliyat } from "@/components/DistrictEvdenEveNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Döşemealtı Evden Eve Nakliyat | Sigortalı & Asansörlü",
  description:
    "Antalya Döşemealtı evden eve nakliyat için hemen teklif alın. Yeniköy, Yeşilbayır ve Çıplaklı'da villa ve konut taşımacılığı.",
  alternates: {
    canonical: "https://www.azerasansor.com/dosemealti-evden-eve-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictEvdenEveNakliyat
      districtKey="dosemealti"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

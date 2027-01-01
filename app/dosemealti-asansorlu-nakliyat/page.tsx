import { Metadata } from "next";
import { DistrictAsansorluNakliyat } from "@/components/DistrictAsansorluNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Döşemealtı Asansörlü Nakliyat | Antalya Nakliyat Hizmeti",
  description:
    "Döşemealtı'nda villa ve çok katlı konutlarda dış cephe asansörüyle güvenli taşıma. Yeniköy, Yeşilbayır ve Çıplaklı'da hızlı kurulum.",
  alternates: {
    canonical: "https://www.azerasansor.com/dosemealti-asansorlu-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictAsansorluNakliyat
      districtKey="dosemealti"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

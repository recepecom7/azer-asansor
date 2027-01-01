import { Metadata } from "next";
import { DistrictAsansorluNakliyat } from "@/components/DistrictAsansorluNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Konyaaltı Asansörlü Nakliyat | Antalya Nakliyat Hizmeti",
  description:
    "Konyaaltı'nda yüksek katlı sitelerde 22. kata kadar mobil asansörle pratik taşıma. Liman, Hurma, Gürsu ve Uncalı'da sigortalı ekip.",
  alternates: {
    canonical: "https://www.azerasansor.com/konyaalti-asansorlu-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictAsansorluNakliyat
      districtKey="konyaalti"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

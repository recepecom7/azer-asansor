import { Metadata } from "next";
import { DistrictAsansorluNakliyat } from "@/components/DistrictAsansorluNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Muratpaşa Asansörlü Nakliyat | Antalya Nakliyat Hizmeti",
  description:
    "Muratpaşa'da dar sokak ve asansörsüz binalarda 22. kata kadar mobil asansörle güvenli taşıma. Meltem, Kızıltoprak ve Bahçelievler'de aynı gün hizmet.",
  alternates: {
    canonical: "https://www.azerasansor.com/muratpasa-asansorlu-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictAsansorluNakliyat
      districtKey="muratpasa"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

import { Metadata } from "next";
import { DistrictAsansorluNakliyat } from "@/components/DistrictAsansorluNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Lara Asansörlü Nakliyat | Antalya Nakliyat Hizmeti",
  description:
    "Lara'da rezidans ve sitelerde 22. kata kadar dış cephe asansörüyle güvenli taşıma. Şirinyalı, Fener, Çağlayan ve Güzeloba'da hızlı kurulum.",
  alternates: {
    canonical: "https://www.azerasansor.com/lara-asansorlu-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictAsansorluNakliyat
      districtKey="lara"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

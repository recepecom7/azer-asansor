import { Metadata } from "next";
import { DistrictAsansorluNakliyat } from "@/components/DistrictAsansorluNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Aksu Asansörlü Nakliyat | Antalya Nakliyat Hizmeti",
  description:
    "Aksu ve Altıntaş'taki yeni sitelerde 22. kata kadar dış cephe asansörüyle hasarsız taşıma. Kemerağzı, Kurşunlu ve Pınarlı'da aynı gün hizmet.",
  alternates: {
    canonical: "https://www.azerasansor.com/aksu-asansorlu-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictAsansorluNakliyat
      districtKey="aksu"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

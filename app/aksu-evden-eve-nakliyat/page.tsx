import { Metadata } from "next";
import { DistrictEvdenEveNakliyat } from "@/components/DistrictEvdenEveNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Aksu Evden Eve Nakliyat | Sigortalı & Asansörlü",
  description:
    "Antalya Aksu evden eve nakliyat için hemen teklif alın. Altıntaş, Kemerağzı, Kurşunlu ve Pınarlı'da sigortalı ve asansörlü taşıma.",
  alternates: {
    canonical: "https://www.azerasansor.com/aksu-evden-eve-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictEvdenEveNakliyat
      districtKey="aksu"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

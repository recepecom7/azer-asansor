import { Metadata } from "next";
import { DistrictEvdenEveNakliyat } from "@/components/DistrictEvdenEveNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Lara Evden Eve Nakliyat | Sigortalı & Asansörlü",
  description:
    "Antalya Lara evden eve nakliyat için hemen teklif alın. Şirinyalı, Fener, Çağlayan ve Güzeloba'da sigortalı ve asansörlü taşıma.",
  alternates: {
    canonical: "https://www.azerasansor.com/lara-evden-eve-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictEvdenEveNakliyat
      districtKey="lara"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

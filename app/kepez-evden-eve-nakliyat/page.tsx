import { Metadata } from "next";
import { DistrictEvdenEveNakliyat } from "@/components/DistrictEvdenEveNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Kepez Evden Eve Nakliyat | Sigortalı & Asansörlü",
  description:
    "Antalya Kepez evden eve nakliyat için hemen teklif alın. Varsak, Kültür, Ahatlı ve Sütçüler'de sigortalı ve asansörlü taşıma.",
  alternates: {
    canonical: "https://www.azerasansor.com/kepez-evden-eve-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictEvdenEveNakliyat
      districtKey="kepez"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

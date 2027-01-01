import { Metadata } from "next";
import { DistrictEvdenEveNakliyat } from "@/components/DistrictEvdenEveNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Muratpaşa Evden Eve Nakliyat | Sigortalı & Asansörlü",
  description:
    "Antalya Muratpaşa evden eve nakliyat için hemen teklif alın. Meltem, Kızıltoprak, Yıldız ve Bahçelievler'de sigortalı ve asansörlü taşıma.",
  alternates: {
    canonical: "https://www.azerasansor.com/muratpasa-evden-eve-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictEvdenEveNakliyat
      districtKey="muratpasa"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

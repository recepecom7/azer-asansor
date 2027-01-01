import { Metadata } from "next";
import { DistrictEvdenEveNakliyat } from "@/components/DistrictEvdenEveNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Konyaaltı Evden Eve Nakliyat | Sigortalı & Asansörlü",
  description:
    "Antalya Konyaaltı evden eve nakliyat için hemen teklif alın. Liman, Hurma, Gürsu ve Uncalı'da sigortalı, asansörlü ve planlı taşıma.",
  alternates: {
    canonical: "https://www.azerasansor.com/konyaalti-evden-eve-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictEvdenEveNakliyat
      districtKey="konyaalti"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

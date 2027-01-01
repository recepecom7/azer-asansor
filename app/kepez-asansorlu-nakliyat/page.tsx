import { Metadata } from "next";
import { DistrictAsansorluNakliyat } from "@/components/DistrictAsansorluNakliyat";
import { getPlaceDetails } from "@/lib/googlePlaces";

export const metadata: Metadata = {
  title: "Kepez Asansörlü Nakliyat | Antalya Nakliyat Hizmeti",
  description:
    "Kepez'de toplu konut ve yüksek bloklarda 22. kata kadar dış cephe asansörüyle hızlı taşıma. Varsak, Kültür ve Sütçüler'de sigortalı hizmet.",
  alternates: {
    canonical: "https://www.azerasansor.com/kepez-asansorlu-nakliyat",
  },
};

export default async function Page() {
  const { rating, reviewCount, reviews } = await getPlaceDetails();

  return (
    <DistrictAsansorluNakliyat
      districtKey="kepez"
      rating={rating}
      reviewCount={reviewCount}
      reviews={reviews}
    />
  );
}

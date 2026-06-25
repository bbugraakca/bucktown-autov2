import { BUSINESS, HOURS } from "./constants";

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: BUSINESS.name,
    image: "https://bucktownautorepair.com/images/hero-sportscar.jpg",
    "@id": "https://bucktownautorepair.com",
    url: "https://bucktownautorepair.com",
    telephone: "+17736987457",
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.addressStreet,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      postalCode: BUSINESS.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    openingHoursSpecification: HOURS.flatMap((schedule) =>
      schedule.dayIndices.map((day) => {
        const dayNames = [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ];
        const [opens, closes] = schedule.hours.split(" – ");
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: dayNames[day],
          opens: to24Hour(opens),
          closes: to24Hour(closes),
        };
      })
    ),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.rating,
      reviewCount: BUSINESS.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    areaServed: [
      "Bucktown, Chicago",
      "Wicker Park, Chicago",
      "Logan Square, Chicago",
      "Chicago, IL",
    ],
  };
}

function to24Hour(time: string): string {
  const match = time.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return "08:00";

  let hours = parseInt(match[1], 10);
  const mins = match[2];
  const period = match[3].toUpperCase();

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return `${hours.toString().padStart(2, "0")}:${mins}`;
}

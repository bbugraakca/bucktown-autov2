import { BUSINESS, HOURS } from "./constants";

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function isOpenNow(): boolean {
  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  for (const schedule of HOURS) {
    if (!schedule.dayIndices.includes(day)) continue;

    const [openStr, closeStr] = schedule.hours.split(" to ");
    const open = parseTimeToMinutes(openStr);
    const close = parseTimeToMinutes(closeStr);

    if (minutes >= open && minutes < close) return true;
  }

  return false;
}

function parseTimeToMinutes(time: string): number {
  const match = time.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return 0;

  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const period = match[3].toUpperCase();

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return hours * 60 + mins;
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

export function getLocalBusinessJsonLd() {
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: BUSINESS.name,
    image: `${BUSINESS.siteUrl}/images/hero-sportscar.jpg`,
    url: BUSINESS.siteUrl,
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
        const [opens, closes] = schedule.hours.split(" to ");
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
  };
}

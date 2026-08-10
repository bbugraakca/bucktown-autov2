export const BUSINESS = {
  name: "Bucktown Auto Repair & Body Shop",
  logoText: "Bucktown Auto",
  tagline: "We Care About Your Car",
  phone: "+1 (773) 698-7457",
  phoneDisplay: "(773) 698-7457",
  phoneHref: "tel:+17736987457",
  email: "mail@bucktownautorepair.com",
  emailHref: "mailto:mail@bucktownautorepair.com",
  address: "1701 W North Ave, Chicago, IL 60622",
  addressStreet: "1701 W North Ave",
  city: "Chicago",
  state: "IL",
  zip: "60622",
  rating: 4.0,
  reviewCount: 148,
  yearsExperience: 20,
  serviceArea: "Bucktown, Wicker Park, Logan Square & greater Chicago",
  googleReviewsUrl:
    "https://www.google.com/maps/place/Bucktown+Auto+Repair+%26+Body+Shop",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=1701+W+North+Ave,+Chicago,+IL+60622&z=15&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=1701+W+North+Ave,+Chicago,+IL+60622",
  geo: { lat: 41.9102, lng: -87.6694 },
  priceRange: "$$",
  instagram: "https://www.instagram.com/bucktownauto1701/",
  siteUrl: "https://bucktownautorepair.com",
} as const;

export const HOURS: {
  days: string;
  hours: string;
  dayIndices: number[];
}[] = [
  { days: "Mon-Fri", hours: "8:00 AM to 7:00 PM", dayIndices: [1, 2, 3, 4, 5] },
  { days: "Saturday", hours: "8:00 AM to 5:00 PM", dayIndices: [6] },
  { days: "Sunday", hours: "10:00 AM to 4:00 PM", dayIndices: [0] },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/body-shop", label: "Body Shop" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    id: "maintenance",
    title: "Auto Maintenance",
    description:
      "Oil changes, filters, fluids, and inspections to keep your car running reliably.",
    icon: "Wrench",
    imageId: "maintenance",
  },
  {
    id: "brakes",
    title: "Brake Repair (Pads & Rotors)",
    description:
      "Brake pads, rotors, and fluid service with quality parts and a clear estimate up front.",
    icon: "Disc",
    imageId: "brakes",
  },
  {
    id: "shocks",
    title: "Shocks & Struts",
    description:
      "Shock and strut replacement to improve ride comfort and handling.",
    icon: "Activity",
    imageId: "shocks",
  },
  {
    id: "diagnosis",
    title: "Diagnostics & Repair",
    description:
      "Check engine light, electrical issues, and computer diagnostics with plain-language explanations.",
    icon: "Cpu",
    imageId: "diagnosis",
  },
  {
    id: "ac",
    title: "Air Conditioning",
    description:
      "A/C recharge, leak checks, compressor work, and cooling system repairs.",
    icon: "Snowflake",
    imageId: "ac",
  },
  {
    id: "tires",
    title: "Tires & Balancing",
    description:
      "Tire rotation, balancing, repair, and alignment for a smoother, safer drive.",
    icon: "CircleDot",
    imageId: "tires",
  },
  {
    id: "tuning",
    title: "Performance Tuning",
    description:
      "ECU and engine tuning for better power and throttle response.",
    icon: "Gauge",
    imageId: "tuning",
  },
  {
    id: "body",
    title: "Body Repair & Painting",
    description:
      "Collision repair and color-matched paint work, from minor dents to full body jobs.",
    icon: "Paintbrush",
    imageId: "body",
  },
] as const;

export const EXTENDED_SERVICES = [
  "Oil Change & Fluid Services",
  "Engine Diagnostics",
  "Exhaust System Repair",
  "Transmission Service",
  "Electrical System Repair",
  "Auto Glass Repair & Replacement",
  "Detailing & Paint Correction",
  "Wheel Alignment",
  "Battery Testing & Replacement",
  "Check Engine Light Diagnosis",
  "Suspension Repair",
  "Fuel System Service",
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "20+ Years in Bucktown",
    description: "Same location on W North Ave, serving Chicago drivers since the early 2000s.",
    icon: "Award",
  },
  {
    title: "Walk-Ins Welcome",
    description: "No appointment needed. Stop by during business hours or call ahead if you prefer.",
    icon: "MapPin",
  },
  {
    title: "Fair Pricing",
    description: "We explain the problem and give you a written estimate before any work starts.",
    icon: "DollarSign",
  },
  {
    title: "Mechanical & Body Shop",
    description: "Repairs and collision work in one place, so you are not bouncing between shops.",
    icon: "Car",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Stop by or call",
    description: "Walk-ins welcome. No appointment needed.",
    icon: "MapPin",
  },
  {
    step: 2,
    title: "Get an estimate",
    description: "We inspect the issue and tell you the cost before we start.",
    icon: "ClipboardCheck",
  },
  {
    step: 3,
    title: "We do the work",
    description: "Our techs handle the repair and keep you updated if anything changes.",
    icon: "Wrench",
  },
  {
    step: 4,
    title: "Pick up your car",
    description: "We walk you through what was done before you leave.",
    icon: "Car",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Marcus",
    neighborhood: "Bucktown",
    rating: 5,
    text: "Walked in without an appointment and they got my brakes done same day. Fair price, honest guys.",
    service: "Brake Repair",
  },
  {
    name: "Sarah",
    neighborhood: "Wicker Park",
    rating: 5,
    text: "They matched the paint after a fender bender and helped with the insurance paperwork.",
    service: "Body & Paint",
  },
  {
    name: "James",
    neighborhood: "Logan Square",
    rating: 4,
    text: "They explain what's wrong and don't push extra work. I've been coming here for years.",
    service: "General Repair",
  },
  {
    name: "Elena",
    neighborhood: "Ukrainian Village",
    rating: 5,
    text: "My A/C died in July. They had it fixed the same afternoon.",
    service: "A/C Repair",
  },
] as const;

export const STATS = [
  { value: 20, suffix: "+", label: "Years Experience" },
  { value: 148, suffix: "+", label: "Google Reviews" },
  { value: 4.0, suffix: "★", label: "Rating", decimals: 1 },
  { value: 8, suffix: "", label: "Core Services" },
  { value: 100, suffix: "%", label: "Walk-Ins Welcome" },
] as const;

export const SERVICE_FORM_OPTIONS = SERVICES.map((s) => s.title);

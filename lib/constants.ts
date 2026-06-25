export const BUSINESS = {
  name: "Bucktown Auto Repair & Body Shop",
  logoText: "Bucktown Auto",
  tagline: "We Care About Your Car",
  phone: "+1 (773) 698-7457",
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
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.8!2d-87.669!3d41.910!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s1701+W+North+Ave%2C+Chicago%2C+IL+60622!5e0!3m2!1sen!2sus!4v1",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=1701+W+North+Ave,+Chicago,+IL+60622",
  geo: { lat: 41.9102, lng: -87.6694 },
  priceRange: "$$",
  instagram: "https://www.instagram.com/bucktownauto1701/",
} as const;

export const HOURS: {
  days: string;
  hours: string;
  dayIndices: number[];
}[] = [
  { days: "Monday – Friday", hours: "8:00 AM – 7:00 PM", dayIndices: [1, 2, 3, 4, 5] },
  { days: "Saturday", hours: "8:00 AM – 5:00 PM", dayIndices: [6] },
  { days: "Sunday", hours: "10:00 AM – 4:00 PM", dayIndices: [0] },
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
    title: "Auto Maintenance Services",
    description:
      "Trust our experienced team for comprehensive Auto Maintenance Services, keeping your vehicle in top shape and maximizing its longevity.",
    icon: "Wrench",
    imageId: "maintenance",
  },
  {
    id: "brakes",
    title: "Brake Repair — Pads & Rotors",
    description:
      "Ensure reliable stopping power and peace of mind with our meticulous brake repair service, featuring high-quality pads and rotors for optimal braking performance.",
    icon: "Disc",
    imageId: "brakes",
  },
  {
    id: "shocks",
    title: "Shocks & Struts Replacement",
    description:
      "Enhance your vehicle's stability and ride quality with our professional shocks and struts replacement, for a smoother, safer drive.",
    icon: "Activity",
    imageId: "shocks",
  },
  {
    id: "diagnosis",
    title: "System Diagnosis & Repair",
    description:
      "Our skilled technicians provide accurate, efficient system diagnosis and repair, ensuring your vehicle's optimal functionality and reliability.",
    icon: "Cpu",
    imageId: "diagnosis",
  },
  {
    id: "ac",
    title: "Air Conditioning Services",
    description:
      "Stay cool and comfortable on the road with our top-notch A/C services — reliable repairs and maintenance for your vehicle's cooling system.",
    icon: "Snowflake",
    imageId: "ac",
  },
  {
    id: "tires",
    title: "Tires & Wheel Balancing",
    description:
      "Experience a smoother ride and improved safety with expert tire and wheel balancing, ensuring precise alignment and optimal performance.",
    icon: "CircleDot",
    imageId: "tires",
  },
  {
    id: "tuning",
    title: "Performance Tuning",
    description:
      "Unlock your vehicle's true potential with our professional performance tuning — custom ECU and engine tuning for more power, sharper response, and optimized drivability.",
    icon: "Gauge",
    imageId: "tuning",
  },
  {
    id: "body",
    title: "Body Repair & Painting",
    description:
      "Restore your vehicle's aesthetics and structural integrity with our top-quality body repair and painting — impeccable craftsmanship and a flawless, color-matched finish.",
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
  "ECU Performance Tuning",
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Expert Engineers",
    description: "Unparalleled automotive expertise.",
    icon: "Award",
  },
  {
    title: "Experienced Skills",
    description: "Decades of hands-on mastery for superior service.",
    icon: "Users",
  },
  {
    title: "Low Cost",
    description: "Honest, low-cost solutions without compromising quality.",
    icon: "DollarSign",
  },
  {
    title: "Guaranteed Service",
    description: "Reliable service guaranteed for your peace of mind.",
    icon: "ShieldCheck",
  },
  {
    title: "Trusted Work",
    description: "Dependable, trusted workmanship you can rely on.",
    icon: "Handshake",
  },
  {
    title: "High Quality",
    description: "Uncompromising quality for exceptional results.",
    icon: "Gem",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Stop by or call",
    description: "Walk-ins welcome — no appointment needed.",
    icon: "MapPin",
  },
  {
    step: 2,
    title: "Free diagnosis & honest estimate",
    description: "Transparent pricing before any work begins.",
    icon: "ClipboardCheck",
  },
  {
    step: 3,
    title: "We fix it right the first time",
    description: "Expert repairs backed by decades of experience.",
    icon: "Wrench",
  },
  {
    step: 4,
    title: "Drive away with confidence",
    description: "Quality work you can trust on every visit.",
    icon: "Car",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Marcus",
    neighborhood: "Bucktown",
    rating: 5,
    text: "Walked in without an appointment and they got my brakes done same day. Fair price, honest guys — exactly what you want in a neighborhood shop.",
    service: "Brake Repair",
  },
  {
    name: "Sarah",
    neighborhood: "Wicker Park",
    rating: 5,
    text: "Had a fender bender and they matched the paint perfectly. Looks like the accident never happened. Insurance claim was handled smoothly too.",
    service: "Body & Paint",
  },
  {
    name: "James",
    neighborhood: "Logan Square",
    rating: 4,
    text: "Been coming here for years. They always explain what's wrong and never push unnecessary repairs. Best mechanic in the area.",
    service: "General Repair",
  },
  {
    name: "Elena",
    neighborhood: "Ukrainian Village",
    rating: 5,
    text: "My A/C died in July — they diagnosed and fixed it within a few hours. Cool air and cool service. Highly recommend.",
    service: "A/C Repair",
  },
  {
    name: "David",
    neighborhood: "River West",
    rating: 4,
    text: "Quick oil change and tire rotation on a Saturday morning. No wait, no hassle. Walk-ins really are welcome here.",
    service: "Maintenance",
  },
  {
    name: "Angela",
    neighborhood: "Humboldt Park",
    rating: 5,
    text: "Had them tune my ECU and the difference is night and day — more power, smoother throttle, and they explained every step. Real pros.",
    service: "Performance Tuning",
  },
] as const;

export const STATS = [
  { value: 20, suffix: "+", label: "Years Experience" },
  { value: 148, suffix: "+", label: "Reviews" },
  { value: 4.0, suffix: "★", label: "Rating", decimals: 1 },
  { value: 9, suffix: "+", label: "Core Services" },
  { value: 100, suffix: "%", label: "Walk-Ins Welcome" },
] as const;

export const SERVICE_FORM_OPTIONS = SERVICES.map((s) => s.title);

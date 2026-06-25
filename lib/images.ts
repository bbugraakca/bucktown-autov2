/** Central image registry — every section uses a unique automotive photo. */

export type ImageEntry = {
  src: string;
  alt: string;
};

export const SITE_IMAGES = {
  hero: {
    src: "/images/hero-sportscar.jpg",
    alt: "Sleek dark sports car — Bucktown Auto Repair Chicago hero",
  },
  aboutHero: {
    src: "/images/about-garage.jpg",
    alt: "Vehicle raised on a hydraulic lift inside an auto repair garage",
  },
  aboutTechnician: {
    src: "/images/about-technician.jpg",
    alt: "Automotive technician performing engine repair in the shop",
  },
  bodyshopPaintbooth: {
    src: "/images/bodyshop-paintbooth.jpg",
    alt: "Technician spray-painting a car body panel in a professional paint booth",
  },
  bodyshopCollision: {
    src: "/images/bodyshop-collision.jpg",
    alt: "Collision damage repair and body work on a vehicle",
  },
  bodyshopSpray: {
    src: "/images/bodyshop-spray.jpg",
    alt: "Professional automotive refinishing and color-matched paint application",
  },
  servicesHero: {
    src: "/images/services-hero-engine.jpg",
    alt: "Detailed view of a car engine bay for diagnostics and repair",
  },
  ctaBanner: {
    src: "/images/cta-banner.jpg",
    alt: "Performance car in an automotive workshop — call for a repair quote",
  },
  services: {
    maintenance: {
      src: "/images/service-maintenance.jpg",
      alt: "Mechanic performing routine auto maintenance under the hood",
    },
    brakes: {
      src: "/images/service-brakes.jpg",
      alt: "Close-up of brake rotors and pads during a brake repair service",
    },
    shocks: {
      src: "/images/service-shocks.jpg",
      alt: "Vehicle wheel and suspension components for shocks and struts service",
    },
    diagnosis: {
      src: "/images/service-diagnosis.jpg",
      alt: "Technician running electronic system diagnostics on a vehicle",
    },
    ac: {
      src: "/images/service-ac.jpg",
      alt: "Technician using AC manifold gauge set to service automotive air conditioning system",
    },
    tires: {
      src: "/images/service-tires.jpg",
      alt: "Car tire and wheel ready for balancing and alignment service",
    },
    tuning: {
      src: "/images/service-tuning.jpg",
      alt: "Custom turbocharged engine bay with performance tuning upgrades — Garrett turbo and aftermarket intake",
    },
    body: {
      src: "/images/service-painting.jpg",
      alt: "Professional body repair and color-matched automotive painting",
    },
  },
} as const;

export type ServiceImageId = keyof typeof SITE_IMAGES.services;

export function getServiceImage(id: ServiceImageId): ImageEntry {
  return SITE_IMAGES.services[id];
}

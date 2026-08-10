import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import Services from "@/components/Services";
import CtaBanner from "@/components/CtaBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { BUSINESS, SERVICES, EXTENDED_SERVICES } from "@/lib/constants";
import { SITE_IMAGES, getServiceImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Auto Repair Services | Maintenance, Brakes, A/C & More",
  description:
    "Full auto repair services in Bucktown, Chicago: maintenance, brake repair, shocks, diagnostics, A/C, tires, performance tuning & body work. Walk-ins welcome.",
  keywords: [
    "auto repair Chicago",
    "brake repair Chicago 60622",
    "oil change Bucktown",
    "A/C repair Chicago",
    "tire balancing Chicago",
  ],
};

const SUB_SERVICES: Record<string, string[]> = {
  maintenance: [
    "Oil change & filter replacement",
    "Fluid flushes (coolant, transmission, brake)",
    "Tune-ups & spark plug replacement",
    "Belt & hose inspection",
    "Multi-point vehicle inspection",
  ],
  brakes: [
    "Brake pad replacement",
    "Rotor resurfacing & replacement",
    "Brake fluid flush",
    "Caliper repair & replacement",
    "Emergency brake service",
  ],
  shocks: [
    "Shock absorber replacement",
    "Strut assembly replacement",
    "Suspension inspection",
    "Coil spring service",
    "Ride quality assessment",
  ],
  diagnosis: [
    "Check engine light diagnosis",
    "Engine diagnostics",
    "Electrical system troubleshooting",
    "Computer scanning & code reading",
    "Performance issue diagnosis",
  ],
  ac: [
    "A/C recharge & leak detection",
    "Compressor repair & replacement",
    "Evaporator & condenser service",
    "Heater core repair",
    "Climate control diagnostics",
  ],
  tires: [
    "Tire rotation & balancing",
    "Wheel alignment",
    "Flat tire repair",
    "New tire installation",
    "TPMS sensor service",
  ],
  tuning: [
    "ECU remapping and calibration",
    "Engine performance tuning",
    "Throttle response tuning",
    "Custom maps for street driving",
  ],
  body: [
    "Collision repair",
    "Dent removal & PDR",
    "Color-matched painting",
    "Bumper repair & replacement",
    "Insurance claim assistance",
  ],
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative py-14 md:py-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={SITE_IMAGES.servicesHero.src}
            alt={SITE_IMAGES.servicesHero.alt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-base/80" />
        </div>
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 relative">
          <h1 className="text-3xl md:text-4xl font-semibold text-white max-w-3xl mb-3 leading-tight">
            Complete Auto Repair Services
          </h1>
          <p className="text-gray-400 max-w-2xl">
            Maintenance, repairs, and body work. Walk in anytime in Bucktown, Chicago.
          </p>
        </div>
      </section>

      <Services showIntro />

      <section className="section-padding bg-panel border-y border-border">
        <div className="container-custom">
          <ScrollReveal className="mb-8">
            <h2 className="section-heading">Everything We Offer</h2>
          </ScrollReveal>

          <div className="space-y-10">
            {SERVICES.map((service, i) => {
              const image = getServiceImage(service.imageId);

              return (
                <ScrollReveal key={service.id} delay={i * 0.04}>
                  <article id={service.id} className="scroll-mt-32">
                    <div className="grid lg:grid-cols-3 gap-8 items-start">
                      <div className="lg:col-span-1 space-y-4">
                        <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 33vw"
                          />
                        </div>
                        <h3 className="text-lg font-semibold text-white">
                          {service.title}
                        </h3>
                        <p className="text-steel text-sm leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      <div className="lg:col-span-2">
                        <ul className="grid sm:grid-cols-2 gap-2.5">
                          {(SUB_SERVICES[service.id] ?? []).map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-gray-300 text-sm"
                            >
                              <ArrowRight className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {i < SERVICES.length - 1 && (
                      <hr className="border-border mt-10" />
                    )}
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-base">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-white">
              Additional Services
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
              {EXTENDED_SERVICES.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 bg-card border border-border rounded-md text-steel text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15} className="text-center mt-8">
            <a href={BUSINESS.phoneHref} className="btn-primary inline-flex">
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call for a Free Estimate
            </a>
          </ScrollReveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

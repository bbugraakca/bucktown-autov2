import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import Services from "@/components/Services";
import CtaBanner from "@/components/CtaBanner";
import ScrollReveal from "@/components/ScrollReveal";
import ServiceIcon from "@/components/ServiceIcon";
import { BUSINESS, SERVICES, EXTENDED_SERVICES } from "@/lib/constants";
import { SITE_IMAGES, getServiceImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Auto Repair Services — Maintenance, Brakes, A/C & More",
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
    "Custom ECU remapping & tuning",
    "Engine performance optimization",
    "Throttle response calibration",
    "Dyno-tested power gains",
    "OEM+ reliability-focused maps",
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
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={SITE_IMAGES.servicesHero.src}
            alt={SITE_IMAGES.servicesHero.alt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-base/85" />
        </div>
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 relative">
          <span className="eyebrow">Our Services</span>
          <h1 className="section-heading max-w-3xl mb-6">
            Complete Auto Repair Services
          </h1>
          <div className="red-divider" />
          <p className="text-gray-400 text-lg max-w-2xl">
            From routine maintenance to complex repairs — expert service with
            walk-in convenience in Bucktown, Chicago.
          </p>
        </div>
      </section>

      <Services showIntro />

      <section className="section-padding bg-panel border-y border-border">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-14">
            <span className="eyebrow">Detailed Services</span>
            <h2 className="section-heading mb-4">Everything We Offer</h2>
            <div className="red-divider mx-auto" />
          </ScrollReveal>

          <div className="space-y-16">
            {SERVICES.map((service, i) => {
              const image = getServiceImage(service.imageId);

              return (
              <ScrollReveal key={service.id} delay={i * 0.05}>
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
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                          <ServiceIcon name={service.icon} className="w-6 h-6 text-accent" />
                        </div>
                        <h3 className="font-display text-xl uppercase text-white tracking-wide">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-steel text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="lg:col-span-2">
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {(SUB_SERVICES[service.id] ?? []).map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-gray-300 text-sm"
                          >
                            <ArrowRight className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {i < SERVICES.length - 1 && (
                    <hr className="border-border mt-16" />
                  )}
                </article>
              </ScrollReveal>
            );})}
          </div>
        </div>
      </section>

      <section className="section-padding bg-base">
        <div className="container-custom">
          <ScrollReveal className="text-center mb-10">
            <span className="eyebrow">And More</span>
            <h2 className="font-display text-3xl uppercase text-white tracking-wide">
              Additional Services
            </h2>
            <div className="red-divider mx-auto mt-4" />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {EXTENDED_SERVICES.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2 bg-card border border-border rounded-full text-steel text-sm hover:border-accent/30 transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="text-center mt-10">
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

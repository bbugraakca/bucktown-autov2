import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import WhyUs from "@/components/WhyUs";
import { MapSection } from "@/components/MapSection";
import CtaBanner from "@/components/CtaBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { BUSINESS } from "@/lib/constants";
import { SITE_IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us | Fixing Cars for Over 20 Years",
  description:
    "Bucktown Auto Repair & Body Shop has served Bucktown, Wicker Park, Logan Square, and Chicago for over 20 years. Walk-ins welcome.",
  keywords: [
    "auto repair Bucktown",
    "mechanic Chicago",
    "body shop Chicago",
    "walk-in auto repair",
  ],
};

export default function AboutPage() {
  return (
    <>
      <section className="relative py-14 md:py-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={SITE_IMAGES.aboutHero.src}
            alt={SITE_IMAGES.aboutHero.alt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-base/80" />
        </div>
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 relative">
          <h1 className="text-3xl md:text-4xl font-semibold text-white max-w-3xl mb-3 leading-tight">
            Fixing Cars for Over 20 Years
          </h1>
          <p className="text-gray-400 max-w-2xl">
            Neighborhood auto repair on W North Ave. Walk-ins welcome, honest estimates, mechanical and body work in one shop.
          </p>
        </div>
      </section>

      <section className="section-padding bg-base">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <ScrollReveal>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-border">
                <Image
                  src={SITE_IMAGES.aboutTechnician.src}
                  alt={SITE_IMAGES.aboutTechnician.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-2xl font-semibold text-white mb-4">Our Story</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed text-sm md:text-base">
                <p>
                  Bucktown Auto Repair &amp; Body Shop has been at 1701 W North Ave for over
                  two decades. We started as a neighborhood garage and grew into a full
                  service shop with mechanical repair and a body shop under the same roof.
                </p>
                <p>
                  Most of our customers find us by word of mouth or by walking in off the
                  street. We tell you what is wrong, what it will cost, and how long it
                  will take before we turn a wrench.
                </p>
                <p>
                  Whether you need an oil change, brake work, A/C repair, or collision
                  repair, you can stop by during business hours. No appointment required.
                </p>
              </div>
              <a href={BUSINESS.phoneHref} className="btn-primary mt-6 inline-flex">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <WhyUs />
      <MapSection />
      <CtaBanner />
    </>
  );
}

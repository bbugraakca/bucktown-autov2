import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import WhyUs from "@/components/WhyUs";
import { MapSection, HoursTable } from "@/components/MapSection";
import CtaBanner from "@/components/CtaBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { BUSINESS } from "@/lib/constants";
import { SITE_IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us — Fixing Cars For Over 20 Years",
  description:
    "Learn about Bucktown Auto Repair & Body Shop — over 20 years serving Bucktown, Wicker Park & Chicago with honest, walk-in friendly auto repair.",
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
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={SITE_IMAGES.aboutHero.src}
            alt={SITE_IMAGES.aboutHero.alt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-base/85" />
          <div className="absolute inset-0 bg-grain opacity-40" />
        </div>
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 relative">
          <span className="eyebrow">About Us</span>
          <h1 className="section-heading max-w-3xl mb-6">
            Fixing Cars For Over 20 Years
          </h1>
          <div className="red-divider" />
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Bucktown Auto Repair &amp; Body Shop has been the trusted choice for
            Chicago drivers who demand quality work, honest pricing, and the
            convenience of walk-in service.
          </p>
        </div>
      </section>

      <section className="section-padding bg-base">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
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
            <ScrollReveal delay={0.15}>
              <h2 className="font-display text-3xl uppercase text-white tracking-wide mb-4">
                Our Story
              </h2>
              <div className="red-divider" />
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  For over two decades, Bucktown Auto Repair &amp; Body Shop has
                  served the Bucktown, Wicker Park, Logan Square, and greater Chicago
                  communities with dependable automotive care. What started as a
                  neighborhood repair shop has grown into a full-service facility
                  trusted by hundreds of satisfied customers.
                </p>
                <p>
                  Our team combines decades of hands-on experience with a commitment
                  to transparency. We believe every driver deserves clear
                  communication, fair pricing, and repairs done right the first time
                  — whether you schedule ahead or simply walk through our doors.
                </p>
                <p>
                  From routine oil changes to complex engine diagnostics, brake
                  repairs, and professional collision work, we treat every vehicle as
                  if it were our own. That&apos;s why our customers keep coming back
                  — and why walk-ins are always welcome.
                </p>
              </div>
              <a href={BUSINESS.phoneHref} className="btn-primary mt-8 inline-flex">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call (773) 698-7457
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <WhyUs />

      <section className="section-padding bg-panel">
        <div className="container-custom max-w-3xl">
          <ScrollReveal className="text-center mb-10">
            <span className="eyebrow">Visit Us</span>
            <h2 className="section-heading mb-4">Location &amp; Hours</h2>
            <div className="red-divider mx-auto" />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="card-base p-6 md:p-8 space-y-6">
              <p className="text-steel text-center">{BUSINESS.address}</p>
              <HoursTable />
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={BUSINESS.phoneHref} className="btn-primary text-center">
                  Call Now
                </a>
                <Link href="/contact" className="btn-outline text-center">
                  Get Directions
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <MapSection />
      <CtaBanner />
    </>
  );
}

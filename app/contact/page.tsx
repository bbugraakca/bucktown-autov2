import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import CallbackForm from "@/components/CallbackForm";
import { MapSection } from "@/components/MapSection";
import CtaBanner from "@/components/CtaBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { GoogleBadge } from "@/components/StarRating";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us | Walk-In Auto Repair in Bucktown",
  description:
    "Contact Bucktown Auto Repair & Body Shop at 1701 W North Ave, Chicago, IL 60622. Call (773) 698-7457 or request a callback. Walk-ins welcome.",
  keywords: [
    "contact auto repair Chicago",
    "Bucktown mechanic phone",
    "auto repair 60622",
    "walk-in mechanic Chicago",
  ],
};

export default function ContactPage() {
  return (
    <>
      <section className="py-12 md:py-14 bg-panel border-b border-border">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-semibold text-white max-w-3xl mb-3">
            Get In Touch
          </h1>
          <p className="text-gray-400 max-w-2xl mb-4">
            Walk in during business hours, call us, or request a callback. No appointment needed.
          </p>
          <GoogleBadge />
        </div>
      </section>

      <section className="section-padding bg-base">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: Phone,
                title: "Call Us",
                content: BUSINESS.phoneDisplay,
                href: BUSINESS.phoneHref,
              },
              {
                icon: Mail,
                title: "Email",
                content: BUSINESS.email,
                href: BUSINESS.emailHref,
              },
              {
                icon: MapPin,
                title: "Visit",
                content: BUSINESS.address,
                href: BUSINESS.directionsUrl,
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <a
                  href={item.href}
                  target={item.title === "Visit" ? "_blank" : undefined}
                  rel={item.title === "Visit" ? "noopener noreferrer" : undefined}
                  className="card-base card-hover p-5 block h-full"
                >
                  <item.icon className="w-6 h-6 text-accent mb-3" aria-hidden="true" />
                  <h2 className="text-base font-semibold text-white mb-1">
                    {item.title}
                  </h2>
                  <p className="text-steel text-sm">{item.content}</p>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CallbackForm />
      <MapSection />
      <CtaBanner />
    </>
  );
}

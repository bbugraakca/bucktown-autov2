import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import CallbackForm from "@/components/CallbackForm";
import { MapSection } from "@/components/MapSection";
import CtaBanner from "@/components/CtaBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { GoogleBadge } from "@/components/StarRating";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us — Walk-In Auto Repair in Bucktown",
  description:
    "Contact Bucktown Auto Repair & Body Shop. 1701 W North Ave, Chicago IL 60622. Call (773) 698-7457 or request a callback. Walk-ins welcome.",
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
      <section className="relative py-24 md:py-32 bg-panel border-b border-border">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <span className="eyebrow">Contact</span>
          <h1 className="section-heading max-w-3xl mb-6">Get In Touch</h1>
          <div className="red-divider" />
          <p className="text-gray-400 text-lg max-w-2xl mb-8">
            Walk in anytime during business hours, call us directly, or fill out
            the form below for a callback. No appointment necessary.
          </p>
          <GoogleBadge />
        </div>
      </section>

      <section className="section-padding bg-base">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Phone,
                title: "Call Us",
                content: BUSINESS.phone,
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
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <a
                  href={item.href}
                  target={item.title === "Visit" ? "_blank" : undefined}
                  rel={item.title === "Visit" ? "noopener noreferrer" : undefined}
                  className="card-base card-hover p-6 block h-full group"
                >
                  <item.icon className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" aria-hidden="true" />
                  <h2 className="font-display text-lg uppercase text-white tracking-wide mb-2">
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

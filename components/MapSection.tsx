"use client";

import { MapPin, Phone, Mail, Navigation } from "lucide-react";
import { BUSINESS, HOURS } from "@/lib/constants";
import { isOpenNow } from "@/lib/utils";
import ScrollReveal from "./ScrollReveal";

export function HoursTable() {
  const open = isOpenNow();

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-card">
            <th className="text-left px-4 py-3 text-white font-medium uppercase tracking-wider text-xs">
              Day
            </th>
            <th className="text-left px-4 py-3 text-white font-medium uppercase tracking-wider text-xs">
              Hours
            </th>
            <th className="text-left px-4 py-3 text-white font-medium uppercase tracking-wider text-xs hidden sm:table-cell">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {HOURS.map((row, i) => {
            const today = new Date().getDay();
            const isToday = row.dayIndices.includes(today);

            return (
              <tr
                key={row.days}
                className={i % 2 === 0 ? "bg-base" : "bg-panel"}
              >
                <td className="px-4 py-3 text-gray-300">{row.days}</td>
                <td className="px-4 py-3 text-steel">{row.hours}</td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  {open && isToday ? (
                    <span className="inline-flex items-center gap-1.5 text-green-400 text-xs font-medium">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      Open Now
                    </span>
                  ) : (
                    <span className="text-steel text-xs">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function MapSection() {
  return (
    <section className="section-padding bg-base">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-12">
          <span className="eyebrow">Find Us</span>
          <h2 className="section-heading mb-4">Service Area & Location</h2>
          <div className="red-divider mx-auto" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Serving {BUSINESS.serviceArea}. Conveniently located on W North Ave in Bucktown.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8">
          <ScrollReveal>
            <div className="rounded-lg overflow-hidden border border-border aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px]">
              <iframe
                title="Bucktown Auto Repair location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.245037!2d-87.6716!3d41.9102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fd2e37f9b8d03%3A0x6b8c8c8c8c8c8c8c!2s1701%20W%20North%20Ave%2C%20Chicago%2C%20IL%2060622!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 300 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[30%] contrast-[1.1]"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="card-base p-6 md:p-8 space-y-6 h-full">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-white font-medium mb-1">Address</p>
                  <p className="text-steel">{BUSINESS.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-white font-medium mb-1">Phone</p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-accent hover:text-accent-hover transition-colors"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-white font-medium mb-1">Email</p>
                  <a
                    href={BUSINESS.emailHref}
                    className="text-accent hover:text-accent-hover transition-colors"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div>
                <p className="text-white font-medium mb-3">Working Hours</p>
                <HoursTable />
              </div>

              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

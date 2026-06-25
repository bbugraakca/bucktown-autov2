"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Star } from "lucide-react";
import { BUSINESS, HOURS } from "@/lib/constants";
import { SITE_IMAGES } from "@/lib/images";
import { isOpenNow } from "@/lib/utils";

export default function Hero() {
  const open = isOpenNow();

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={SITE_IMAGES.hero.src}
          alt={SITE_IMAGES.hero.alt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-base via-base/90 to-base/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-base/40" />
        <div className="absolute inset-0 bg-grain opacity-50" />
      </div>

      <div className="relative container-custom mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Bucktown Auto Repair & Body Shop</span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase text-white tracking-tight leading-[0.95] mb-6">
              We Care About Your Car
            </h1>
            <div className="red-divider" />
            <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-8 leading-relaxed">
              Choose us for your car repair needs and experience the unrivaled expertise,
              top-notch service, and customer satisfaction that have made us the preferred
              choice for countless satisfied clients in Chicago.{" "}
              <strong className="text-white">Walk-ins are always welcome.</strong>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href={BUSINESS.phoneHref} className="btn-primary">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call (773) 698-7457
              </a>
              <Link href="/contact" className="btn-outline">
                Get a Free Estimate
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-steel">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                4.0 (148 Reviews)
              </span>
              <span className="hidden sm:inline text-border">·</span>
              <span>20+ Years Experience</span>
              <span className="hidden sm:inline text-border">·</span>
              <span className="text-accent font-medium">Walk-Ins Welcome</span>
              <span className="hidden sm:inline text-border">·</span>
              <span>Bucktown, Chicago</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="glass-card p-6 space-y-5">
              <h2 className="font-display text-2xl uppercase text-white tracking-wide">
                Visit Us Today
              </h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-white font-medium">Location</p>
                  <p className="text-steel text-sm">{BUSINESS.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-white font-medium">Hours</p>
                    {open && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-green-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        Open Now
                      </span>
                    )}
                  </div>
                  <ul className="text-steel text-sm space-y-0.5">
                    {HOURS.map((h) => (
                      <li key={h.days}>
                        {h.days}: {h.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-accent hover:text-accent-hover transition-colors text-sm"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>

              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full text-center text-xs"
              >
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-base to-transparent pointer-events-none" />
    </section>
  );
}

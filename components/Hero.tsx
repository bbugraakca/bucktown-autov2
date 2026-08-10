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
    <section className="relative min-h-[65vh] sm:min-h-[70vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={SITE_IMAGES.hero.src}
          alt={SITE_IMAGES.hero.alt}
          fill
          priority
          className="object-cover object-[70%_center] sm:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-base via-base/92 to-base/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-base/80 via-transparent to-base/30" />
      </div>

      <div className="relative container-custom mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.15] mb-4">
              We Care About Your Car
            </h1>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mb-5">
              Expert auto repair and body work in Chicago. Over 20 years of trusted service.{" "}
              <strong className="text-white font-medium">Walk-ins are always welcome.</strong>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a href={BUSINESS.phoneHref} className="btn-primary w-full sm:w-auto min-h-12">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <Link href="/contact" className="btn-outline w-full sm:w-auto min-h-12">
                Get a Free Estimate
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-steel">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                {BUSINESS.rating} ({BUSINESS.reviewCount} reviews)
              </span>
              <span className="hidden sm:inline">·</span>
              <span>20+ Years Experience</span>
              <span className="hidden sm:inline">·</span>
              <span className="text-white">Walk-Ins Welcome</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hidden lg:block"
          >
            <div className="glass-card p-6 space-y-5">
              <h2 className="text-lg font-semibold text-white">
                Visit Us Today
              </h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-white font-medium text-sm">Location</p>
                  <p className="text-steel text-sm">{BUSINESS.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-white font-medium text-sm">Hours</p>
                    {open && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-green-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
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
                  <p className="text-white font-medium text-sm">Phone</p>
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
                className="btn-outline w-full text-center"
              >
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

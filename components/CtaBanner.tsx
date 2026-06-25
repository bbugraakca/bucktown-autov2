import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { SITE_IMAGES } from "@/lib/images";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={SITE_IMAGES.ctaBanner.src}
          alt={SITE_IMAGES.ctaBanner.alt}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-base via-base/85 to-base/70" />
        <div className="absolute inset-0 bg-accent/20 mix-blend-multiply" />
      </div>
      <div className="absolute inset-0 bg-carbon opacity-20" />

      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl uppercase text-white tracking-tight mb-4">
            Need a repair or a quote?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            No appointment necessary. Walk in or call us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-base font-semibold uppercase tracking-wider text-sm rounded transition-all duration-300 hover:bg-gray-100"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call Now
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-white text-white font-semibold uppercase tracking-wider text-sm rounded transition-all duration-300 hover:bg-white/10"
            >
              Get a Free Estimate
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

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
        <div className="absolute inset-0 bg-base/80" />
      </div>

      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14 relative">
        <div className="max-w-xl">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
            Need a repair or a quote?
          </h2>
          <p className="text-gray-400 mb-6">
            No appointment necessary. Walk in or call us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={BUSINESS.phoneHref} className="btn-primary w-full sm:w-auto">
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call Now
            </a>
            <Link href="/contact" className="btn-outline w-full sm:w-auto">
              Get a Free Estimate
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

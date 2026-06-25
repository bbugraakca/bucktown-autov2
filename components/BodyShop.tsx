import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SITE_IMAGES, type ImageEntry } from "@/lib/images";
import ScrollReveal from "./ScrollReveal";

const highlights = [
  "Collision repair & dent removal",
  "Color-matched professional painting",
  "Restored to pre-accident condition",
  "Insurance claim assistance",
  "Frame straightening & structural repair",
  "Clear coat & finish protection",
];

interface BodyShopProps {
  compact?: boolean;
  image?: ImageEntry;
}

export default function BodyShop({
  compact = false,
  image = SITE_IMAGES.bodyshopPaintbooth,
}: BodyShopProps) {
  return (
    <section className="section-padding bg-panel relative overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-border">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-base/60 to-transparent" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <span className="eyebrow">Body Shop</span>
            <h2 className="section-heading mb-4">
              {compact ? "Collision & Paint Experts" : "Premium Body Repair & Painting"}
            </h2>
            <div className="red-divider" />
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              From minor dents to major collision damage, our body shop delivers
              impeccable craftsmanship and flawless, color-matched finishes. We restore
              your vehicle to pre-accident condition and assist with insurance claims
              every step of the way.
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/contact" className="btn-primary">
              Get a Free Body Shop Estimate
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

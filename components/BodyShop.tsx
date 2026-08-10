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
    <section className="section-padding bg-panel">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <ScrollReveal>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-border">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="section-heading">
              {compact ? "Collision & Paint Experts" : "Body Repair & Painting"}
            </h2>
            <p className="text-gray-400 mb-5">
              From minor dents to major collision damage. Color-matched finishes
              and insurance claim help every step of the way.
            </p>

            <ul className="space-y-2.5 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-gray-300 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              Get a Free Body Shop Estimate
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

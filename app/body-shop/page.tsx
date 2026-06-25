import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Phone, Shield, Palette, Hammer } from "lucide-react";
import BodyShop from "@/components/BodyShop";
import Process from "@/components/Process";
import CallbackForm from "@/components/CallbackForm";
import CtaBanner from "@/components/CtaBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { BUSINESS } from "@/lib/constants";
import { SITE_IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Body Shop — Collision Repair & Professional Painting",
  description:
    "Expert collision repair & color-matched painting in Bucktown, Chicago. Dent work, frame repair, insurance claims. Free body shop estimates.",
  keywords: [
    "body shop Bucktown",
    "collision repair Wicker Park",
    "auto painting Chicago",
    "dent repair Chicago 60622",
  ],
};

const bodyServices = [
  {
    icon: Hammer,
    title: "Collision Repair",
    description:
      "Structural and cosmetic damage from fender benders to major accidents — restored to factory specifications.",
  },
  {
    icon: Palette,
    title: "Professional Painting",
    description:
      "State-of-the-art color matching and premium clear coat finishes for a flawless, seamless result.",
  },
  {
    icon: Shield,
    title: "Insurance Claims",
    description:
      "We work directly with insurance companies to streamline your claim and get you back on the road faster.",
  },
];

const processDetails = [
  "Free damage assessment & estimate",
  "Insurance coordination & documentation",
  "Precision body work & frame alignment",
  "Color-matched paint in controlled booth",
  "Quality inspection before delivery",
  "Restored to pre-accident condition",
];

export default function BodyShopPage() {
  return (
    <>
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={SITE_IMAGES.bodyshopCollision.src}
            alt={SITE_IMAGES.bodyshopCollision.alt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-base/85" />
          <div className="absolute inset-0 bg-grain opacity-40" />
        </div>
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 relative">
          <span className="eyebrow">Body Shop</span>
          <h1 className="section-heading max-w-3xl mb-6">
            Collision Repair &amp; Professional Painting
          </h1>
          <div className="red-divider" />
          <p className="text-gray-400 text-lg max-w-2xl mb-8">
            Impeccable craftsmanship, color-matched finishes, and insurance claim
            assistance — your vehicle restored to pre-accident condition.
          </p>
          <Link href="/contact" className="btn-primary">
            Get a Free Body Shop Estimate
          </Link>
        </div>
      </section>

      <section className="section-padding bg-base">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {bodyServices.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <article className="card-base card-hover p-6 h-full">
                  <item.icon className="w-8 h-8 text-accent mb-4" aria-hidden="true" />
                  <h2 className="font-display text-xl uppercase text-white tracking-wide mb-3">
                    {item.title}
                  </h2>
                  <p className="text-steel text-sm leading-relaxed">{item.description}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="eyebrow">Our Process</span>
              <h2 className="font-display text-3xl uppercase text-white tracking-wide mb-4">
                From Damage to Like-New
              </h2>
              <div className="red-divider" />
              <ul className="space-y-3 mt-6">
                {processDetails.map((step) => (
                  <li key={step} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    {step}
                  </li>
                ))}
              </ul>
              <a href={BUSINESS.phoneHref} className="btn-primary mt-8 inline-flex">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call (773) 698-7457
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-border">
                <Image
                  src={SITE_IMAGES.bodyshopSpray.src}
                  alt={SITE_IMAGES.bodyshopSpray.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <BodyShop image={SITE_IMAGES.bodyshopPaintbooth} />
      <Process />
      <CallbackForm />
      <CtaBanner />
    </>
  );
}

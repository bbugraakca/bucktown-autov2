import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Phone, Shield, Palette, Hammer } from "lucide-react";
import BodyShop from "@/components/BodyShop";
import CallbackForm from "@/components/CallbackForm";
import CtaBanner from "@/components/CtaBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { BUSINESS } from "@/lib/constants";
import { SITE_IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Body Shop | Collision Repair & Painting",
  description:
    "Collision repair and color-matched painting in Bucktown, Chicago. Dent work, frame repair, and insurance estimates. Walk-ins welcome.",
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
      "Fender benders to frame damage. We repair the structure and body panels so the car drives and looks right again.",
  },
  {
    icon: Palette,
    title: "Paint & Refinish",
    description:
      "Color-matched paint and clear coat in our booth. Blends with the existing finish on the car.",
  },
  {
    icon: Shield,
    title: "Insurance Help",
    description:
      "We can provide estimates and photos for your insurance claim and answer questions about the process.",
  },
];

const processDetails = [
  "Free damage assessment and estimate",
  "Insurance paperwork if you need it",
  "Body work and frame alignment",
  "Color-matched paint",
  "Final inspection before pickup",
];

export default function BodyShopPage() {
  return (
    <>
      <section className="relative py-14 md:py-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={SITE_IMAGES.bodyshopCollision.src}
            alt={SITE_IMAGES.bodyshopCollision.alt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-base/80" />
        </div>
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 relative">
          <h1 className="text-3xl md:text-4xl font-semibold text-white max-w-3xl mb-3 leading-tight">
            Collision Repair &amp; Painting
          </h1>
          <p className="text-gray-400 max-w-2xl mb-5">
            Color-matched paint, dent repair, and insurance estimates at our Bucktown body shop.
          </p>
          <Link href="/contact" className="btn-primary">
            Get a Free Body Shop Estimate
          </Link>
        </div>
      </section>

      <section className="section-padding bg-base">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-5 mb-10">
            {bodyServices.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <article className="card-base card-hover p-5 h-full">
                  <item.icon className="w-6 h-6 text-accent mb-3" aria-hidden="true" />
                  <h2 className="text-base font-semibold text-white mb-2">
                    {item.title}
                  </h2>
                  <p className="text-steel text-sm leading-relaxed">{item.description}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <ScrollReveal>
              <h2 className="text-2xl font-semibold text-white mb-4">What to Expect</h2>
              <ul className="space-y-2.5">
                {processDetails.map((step) => (
                  <li key={step} className="flex items-start gap-2.5 text-gray-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    {step}
                  </li>
                ))}
              </ul>
              <a href={BUSINESS.phoneHref} className="btn-primary mt-6 inline-flex">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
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
      <CallbackForm />
      <CtaBanner />
    </>
  );
}

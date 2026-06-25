import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { getServiceImage } from "@/lib/images";
import ScrollReveal from "./ScrollReveal";
import ServiceIcon from "./ServiceIcon";

interface ServicesProps {
  showAll?: boolean;
  showIntro?: boolean;
}

export default function Services({ showAll = false, showIntro = true }: ServicesProps) {
  return (
    <section id="services" className="section-padding bg-base relative">
      <div className="absolute top-0 right-0 w-1/3 h-full diagonal-accent opacity-50 pointer-events-none" />
      <div className="container-custom relative">
        <ScrollReveal>
          <span className="eyebrow">Our Services</span>
          <h2 className="section-heading mb-4">What We Do</h2>
          <div className="red-divider" />
          {showIntro && (
            <p className="text-gray-400 text-lg max-w-3xl mb-12 leading-relaxed">
              At Bucktown Auto Repair, our dedication to detail, efficiency, and customer
              satisfaction sets us apart. Whether you need routine maintenance or complex
              repairs, our reliable, skilled team makes us the best decision for your
              automotive needs — your search for top-notch car repair ends here.
            </p>
          )}
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => {
            const image = getServiceImage(service.imageId);

            return (
              <ScrollReveal key={service.id} delay={i * 0.05}>
                <article className="card-base card-hover overflow-hidden h-full flex flex-col group">
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 w-10 h-10 rounded-lg bg-accent/90 border border-accent flex items-center justify-center shadow-accent-glow">
                      <ServiceIcon name={service.icon} className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-display text-lg uppercase text-white tracking-wide mb-3">
                      {service.title}
                    </h3>
                    <p className="text-steel text-sm leading-relaxed flex-grow mb-4">
                      {service.description}
                    </p>
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1 text-accent text-sm font-medium uppercase tracking-wider hover:text-accent-hover transition-colors"
                    >
                      Learn more
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {!showAll && (
          <ScrollReveal className="mt-10 text-center">
            <p className="text-steel mb-4">
              Plus oil changes, diagnostics, transmission, electrical &amp; many more.
            </p>
            <Link href="/services" className="btn-outline">
              View All Services
            </Link>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}

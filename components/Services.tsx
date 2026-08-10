import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { getServiceImage } from "@/lib/images";
import ScrollReveal from "./ScrollReveal";

interface ServicesProps {
  showIntro?: boolean;
}

export default function Services({ showIntro = true }: ServicesProps) {
  return (
    <section id="services" className="section-padding bg-base">
      <div className="container-custom">
        <ScrollReveal>
          <h2 className="section-heading">What We Do</h2>
          {showIntro && (
            <p className="text-gray-400 max-w-3xl mb-8">
              Routine maintenance, complex repairs, and body work. Walk in anytime.
            </p>
          )}
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, i) => {
            const image = getServiceImage(service.imageId);

            return (
              <ScrollReveal key={service.id} delay={i * 0.04}>
                <article className="card-base card-hover overflow-hidden h-full flex flex-col">
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-base font-semibold text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-steel text-sm leading-relaxed flex-grow mb-4">
                      {service.description}
                    </p>
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1 text-accent text-sm font-medium hover:text-accent-hover transition-colors"
                    >
                      Learn more
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="mt-8 text-center">
            <p className="text-steel mb-4 text-sm">
              Oil changes, diagnostics, transmission, electrical & more.
            </p>
            <Link href="/services" className="btn-outline">
              View All Services
            </Link>
          </ScrollReveal>
      </div>
    </section>
  );
}

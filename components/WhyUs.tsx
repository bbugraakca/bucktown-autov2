import { WHY_CHOOSE_US, BUSINESS } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";
import ServiceIcon from "./ServiceIcon";

export default function WhyUs() {
  return (
    <section className="section-padding bg-base">
      <div className="container-custom">
        <ScrollReveal className="mb-8 max-w-2xl">
          <h2 className="section-heading">Why Choose Us</h2>
          <p className="text-gray-400 text-sm">
            {BUSINESS.serviceArea}.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_US.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.05}>
              <article className="card-base card-hover p-5">
                <div className="w-10 h-10 rounded-lg bg-panel border border-border flex items-center justify-center mb-4">
                  <ServiceIcon name={item.icon} className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-base font-semibold text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-steel text-sm">{item.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { WHY_CHOOSE_US } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";
import ServiceIcon from "./ServiceIcon";

export default function WhyUs() {
  return (
    <section className="section-padding bg-base">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-14">
          <span className="eyebrow">Why Choose Us</span>
          <h2 className="section-heading mb-4">The Bucktown Difference</h2>
          <div className="red-divider mx-auto" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            Over 20 years of trusted automotive service in the heart of Chicago.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.08}>
              <article className="card-base card-hover p-6 text-center group">
                <div className="w-14 h-14 rounded-full bg-panel border border-border flex items-center justify-center mx-auto mb-4 group-hover:border-accent/40 group-hover:shadow-accent-glow transition-all">
                  <ServiceIcon name={item.icon} className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-display text-xl uppercase text-white tracking-wide mb-2">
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

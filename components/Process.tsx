import { PROCESS_STEPS } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";
import ServiceIcon from "./ServiceIcon";

export default function Process() {
  return (
    <section className="section-padding bg-panel border-y border-border">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-14">
          <span className="eyebrow">How It Works</span>
          <h2 className="section-heading mb-4">Simple. Fast. Reliable.</h2>
          <div className="red-divider mx-auto" />
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, i) => (
            <ScrollReveal key={step.step} delay={i * 0.1}>
              <div className="relative text-center">
                {i < PROCESS_STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-border"
                    aria-hidden="true"
                  />
                )}
                <div className="w-16 h-16 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center mx-auto mb-4 relative z-10">
                  <ServiceIcon name={step.icon} className="w-7 h-7 text-accent" />
                </div>
                <span className="text-accent font-display text-sm uppercase tracking-widest">
                  Step {step.step}
                </span>
                <h3 className="font-display text-lg uppercase text-white tracking-wide mt-2 mb-2">
                  {step.title}
                </h3>
                <p className="text-steel text-sm">{step.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

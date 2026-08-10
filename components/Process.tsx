import { PROCESS_STEPS } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";
import ServiceIcon from "./ServiceIcon";

export default function Process() {
  return (
    <section className="section-padding bg-panel border-y border-border">
      <div className="container-custom">
        <ScrollReveal className="mb-8 text-center max-w-xl mx-auto">
          <h2 className="section-heading">How It Works</h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, i) => (
            <ScrollReveal key={step.step} delay={i * 0.08}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center mx-auto mb-4">
                  <ServiceIcon name={step.icon} className="w-5 h-5 text-accent" />
                </div>
                <p className="text-steel text-xs mb-1">Step {step.step}</p>
                <h3 className="text-base font-semibold text-white mb-1.5">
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

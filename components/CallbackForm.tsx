"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { SERVICE_FORM_OPTIONS } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";

export default function CallbackForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: connect form — e.g. Formspree, Resend, or custom API route
    setSubmitted(true);
  };

  return (
    <section id="callback" className="section-padding bg-panel">
      <div className="container-custom max-w-2xl">
        <ScrollReveal className="text-center mb-10">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="section-heading mb-4">Request a Callback</h2>
          <div className="red-divider mx-auto" />
          <p className="text-gray-400 mt-6">
            Fill out the form below and we&apos;ll get back to you promptly. Walk-ins are
            always welcome — no appointment needed.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="card-base p-6 md:p-8">
            {submitted ? (
              <div className="text-center py-8">
                <p className="text-white text-lg font-medium mb-2">Thank you!</p>
                <p className="text-steel">
                  Your request has been received. We&apos;ll contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm text-gray-300 mb-1.5">
                      Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full bg-base border border-border rounded px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-gray-300 mb-1.5">
                      Email <span className="text-accent">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full bg-base border border-border rounded px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent transition-colors"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm text-gray-300 mb-1.5">
                      Contact Number <span className="text-accent">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full bg-base border border-border rounded px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent transition-colors"
                      placeholder="(773) 555-0123"
                    />
                  </div>
                  <div>
                    <label htmlFor="vehicle" className="block text-sm text-gray-300 mb-1.5">
                      Vehicle (year/make/model)
                    </label>
                    <input
                      type="text"
                      id="vehicle"
                      name="vehicle"
                      className="w-full bg-base border border-border rounded px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent transition-colors"
                      placeholder="2020 Honda Civic"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm text-gray-300 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full bg-base border border-border rounded px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICE_FORM_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-300 mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full bg-base border border-border rounded px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Tell us about your vehicle and what you need..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Send Request
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

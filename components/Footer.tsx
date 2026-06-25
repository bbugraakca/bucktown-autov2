import Link from "next/link";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import { BUSINESS, NAV_LINKS, SERVICES, HOURS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-panel border-t border-border">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="font-display text-xl uppercase text-white">
                Bucktown <span className="text-accent">Auto</span>
              </span>
            </Link>
            <p className="text-steel text-sm mb-4">{BUSINESS.tagline}</p>
            <p className="text-steel text-xs">
              Serving Bucktown, Wicker Park, Logan Square &amp; Chicago
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Bucktown Auto on Instagram"
                className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-steel hover:text-accent hover:border-accent/40 transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase text-white tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-steel text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase text-white tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="text-steel text-sm hover:text-accent transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase text-white tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-steel">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                {BUSINESS.address}
              </li>
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-2 text-steel hover:text-accent transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="flex items-center gap-2 text-steel hover:text-accent transition-colors"
                >
                  <Mail className="w-4 h-4 text-accent" aria-hidden="true" />
                  {BUSINESS.email}
                </a>
              </li>
            </ul>

            <h4 className="font-display text-xs uppercase text-white tracking-wider mt-6 mb-2">
              Hours
            </h4>
            <ul className="space-y-1 text-steel text-xs">
              {HOURS.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.hours}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-steel text-xs">
          <p>© 2026 Bucktown Auto Repair & Body Shop. All rights reserved.</p>
          <p className="text-accent font-medium uppercase tracking-wider">
            Walk-Ins Welcome
          </p>
        </div>
      </div>
    </footer>
  );
}

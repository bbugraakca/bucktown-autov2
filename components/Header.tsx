"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-base/90 backdrop-blur-lg border-b border-border transition-all duration-300",
        scrolled && "shadow-lg"
      )}
    >
      <div
        className={cn(
          "container-custom mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <Link href="/" className="shrink-0" aria-label="Bucktown Auto home">
          <span className="font-display text-xl sm:text-2xl uppercase tracking-wide text-white">
            Bucktown{" "}
            <span className="text-accent">Auto</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-wider text-gray-300 hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={BUSINESS.phoneHref}
            className="text-sm text-steel hover:text-white transition-colors flex items-center gap-2"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            {BUSINESS.phone}
          </a>
          <a href={BUSINESS.phoneHref} className="btn-primary text-xs py-2.5 px-5">
            Call Now
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[calc(var(--header-offset,80px))] bg-base/98 z-40">
          <nav className="flex flex-col p-6 gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg uppercase tracking-wider text-white py-3 border-b border-border"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a href={BUSINESS.phoneHref} className="btn-primary mt-4 text-center">
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

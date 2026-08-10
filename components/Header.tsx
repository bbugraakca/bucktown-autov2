"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 bg-base/95 backdrop-blur-lg border-b border-border transition-shadow duration-300",
          scrolled && "shadow-lg"
        )}
      >
        <div
          className={cn(
            "container-custom mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-[padding] duration-300",
            scrolled ? "py-3" : "py-4 sm:py-5"
          )}
        >
          <Link href="/" className="shrink-0 min-w-0" aria-label="Bucktown Auto home">
            <span className="text-lg sm:text-2xl font-semibold text-white truncate block">
              Bucktown <span className="text-accent">Auto</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-gray-300 hover:text-white transition-colors"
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

          <div className="flex lg:hidden items-center gap-0.5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center min-h-11 min-w-11 text-accent"
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex items-center justify-center min-h-11 min-w-11 text-white"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-nav"
          className={cn(
            "lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out",
            mobileOpen
              ? "max-h-[min(70dvh,520px)] opacity-100 border-t border-border"
              : "max-h-0 opacity-0 pointer-events-none"
          )}
          aria-hidden={!mobileOpen}
        >
          <nav
            className="flex flex-col px-4 sm:px-6 pb-5 pt-1 overflow-y-auto max-h-[min(70dvh,520px)]"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base text-white py-3.5 border-b border-border min-h-11 flex items-center active:text-accent"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={BUSINESS.phoneHref}
              className="btn-primary mt-5 w-full text-center min-h-12"
              onClick={() => setMobileOpen(false)}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay}
            </a>
          </nav>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/55"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}

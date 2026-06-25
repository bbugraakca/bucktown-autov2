"use client";

import { MapPin, Star } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function TopBar() {
  return (
    <div className="bg-panel border-b border-border text-xs sm:text-sm">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-steel">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
          <span>{BUSINESS.address}</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-6">
          <span className="text-accent font-semibold uppercase tracking-wider">
            Walk-Ins Welcome
          </span>
          <span className="hidden sm:inline text-border">·</span>
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            {BUSINESS.rating} ({BUSINESS.reviewCount})
          </span>
        </div>
      </div>
    </div>
  );
}

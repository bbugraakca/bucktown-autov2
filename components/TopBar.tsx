"use client";

import { MapPin, Star } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function TopBar() {
  return (
    <div className="bg-panel border-b border-border text-xs sm:text-sm">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-steel">
        <div className="flex items-center gap-1.5 min-w-0">
          <MapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
          <span className="truncate">
            <span className="sm:hidden">{BUSINESS.addressStreet}</span>
            <span className="hidden sm:inline">{BUSINESS.address}</span>
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-6 shrink-0">
          <span className="text-white text-xs sm:text-sm font-medium whitespace-nowrap">
            Walk-Ins Welcome
          </span>
          <span className="hidden sm:inline text-border">·</span>
          <span className="hidden sm:flex items-center gap-1 whitespace-nowrap">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            {BUSINESS.rating} ({BUSINESS.reviewCount})
          </span>
        </div>
      </div>
    </div>
  );
}

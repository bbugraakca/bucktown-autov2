"use client";

import { Star } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  className?: string;
  size?: "sm" | "md";
}

export default function StarRating({
  rating,
  className,
  size = "md",
}: StarRatingProps) {
  const iconSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            iconSize,
            i < Math.floor(rating)
              ? "fill-amber-400 text-amber-400"
              : i < rating
                ? "fill-amber-400/50 text-amber-400"
                : "fill-none text-gray-600"
          )}
        />
      ))}
    </div>
  );
}

export function GoogleBadge({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2",
        className
      )}
    >
      <StarRating rating={BUSINESS.rating} size="sm" />
      <span className="text-white font-semibold text-sm">
        {BUSINESS.rating}★
      </span>
      <span className="text-steel text-sm">
        ({BUSINESS.reviewCount} Google Reviews)
      </span>
    </div>
  );
}

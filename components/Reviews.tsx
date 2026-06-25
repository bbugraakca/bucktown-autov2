import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { BUSINESS, TESTIMONIALS } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";
import StarRating, { GoogleBadge } from "./StarRating";

interface ReviewsProps {
  limit?: number;
}

export default function Reviews({ limit }: ReviewsProps) {
  const reviews = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;

  return (
    <section id="reviews" className="section-padding bg-base">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-12">
          <span className="eyebrow">Testimonials</span>
          <h2 className="section-heading mb-6">What Our Customers Say</h2>
          <GoogleBadge className="mb-4" />
          <div>
            <a
              href={BUSINESS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent hover:text-accent-hover text-sm uppercase tracking-wider transition-colors"
            >
              Read Google Reviews
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <ScrollReveal key={review.name + review.neighborhood} delay={i * 0.08}>
              <article className="card-base card-hover p-6 h-full flex flex-col">
                <StarRating rating={review.rating} className="mb-4" />
                <p className="text-gray-300 text-sm leading-relaxed flex-grow mb-4 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="border-t border-border pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">{review.name}</p>
                    <p className="text-steel text-xs">{review.neighborhood}, Chicago</p>
                  </div>
                  <span className="text-xs text-accent uppercase tracking-wider">
                    {review.service}
                  </span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

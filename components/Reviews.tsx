import { ExternalLink } from "lucide-react";
import { BUSINESS, TESTIMONIALS } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";
import StarRating from "./StarRating";

interface ReviewsProps {
  limit?: number;
}

export default function Reviews({ limit }: ReviewsProps) {
  const reviews = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;

  return (
    <section id="reviews" className="section-padding bg-base">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-8">
          <h2 className="section-heading">What Our Customers Say</h2>
          <p className="text-steel text-sm mb-3">
            Rated {BUSINESS.rating} on Google ({BUSINESS.reviewCount} reviews)
          </p>
          <a
            href={BUSINESS.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover text-sm transition-colors"
          >
            Read Google Reviews
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <ScrollReveal key={review.name + review.neighborhood} delay={i * 0.05}>
              <article className="card-base p-5 h-full flex flex-col">
                <StarRating rating={review.rating} className="mb-3" />
                <p className="text-gray-300 text-sm leading-relaxed flex-grow mb-4">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="border-t border-border pt-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-white text-sm font-medium">{review.name}</p>
                    <p className="text-steel text-xs">{review.neighborhood}, Chicago</p>
                  </div>
                  <span className="text-xs text-steel shrink-0 text-right">{review.service}</span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

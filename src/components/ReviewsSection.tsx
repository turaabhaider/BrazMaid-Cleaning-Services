import { Star, ExternalLink } from "lucide-react";
import { BRAZMAID_INFO } from "../data/brazmaidData";

export default function ReviewsSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
          Reputation
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Trusted for a Reason. Appreciated for the Details.
        </h2>

        <div className="mt-10 rounded-3xl border border-hairline bg-linen px-8 py-10 shadow-card">
          <div className="flex items-center justify-center gap-1.5 text-champagne">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <p className="mt-4 font-serif text-5xl font-semibold text-ink">
            {BRAZMAID_INFO.ratingValue} / 5.0
          </p>
          <p className="mt-2 text-sm font-medium text-slateMuted">
            {BRAZMAID_INFO.reviewCount} Google Reviews provided by the business
          </p>
          <a
            href={BRAZMAID_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition hover:text-ink"
          >
            Follow BrazMaid on Instagram
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
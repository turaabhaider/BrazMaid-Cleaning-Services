import { Check, ArrowRight } from "lucide-react";

const features = [
  "Thoughtful Attention to Detail",
  "Residential & Commercial Expertise",
  "Flexible Cleaning Plans",
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border border-hairline shadow-card">
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
              alt="Professionally maintained luxury home interior"
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            The BrazMaid Experience
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            Where Every Detail Matters.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slateMuted">
            At BrazMaid, we believe a beautifully maintained space makes a
            difference. Since 2017, we have been serving homes and businesses
            across Tampa Bay with residential and commercial cleaning services
            designed around care, consistency, and attention to detail.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slateMuted">
            Whether you need a spotless home, a refreshed condo, or a
            professionally maintained commercial environment, BrazMaid is here
            to help make your space feel its best.
          </p>

          <ul className="mt-8 space-y-3.5">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm font-medium text-ink">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-linen text-forest">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <a
            href="#services"
            className="mt-9 inline-flex items-center gap-2 rounded-full border border-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition hover:bg-forest hover:text-white"
          >
            Discover BrazMaid
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
import {
  Home,
  Building2,
  Sparkles,
  Repeat,
  Briefcase,
  Users,
  Waves,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES } from "../data/brazmaidData";

const icons = {
  Home,
  Building2,
  Sparkles,
  Repeat,
  Briefcase,
  Users,
  Waves,
};

export default function ServicesSection() {
  return (
    <section id="services" className="border-y border-hairline bg-linen py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            Our Services
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            Exceptional Care for Every Space.
          </h2>
          <p className="mt-4 text-base text-slateMuted">
            From luxury homes to professional commercial environments, explore
            cleaning solutions designed to meet your needs.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = icons[service.icon];
            return (
              <article
                key={service.code}
                className="group overflow-hidden rounded-3xl border border-hairline bg-white shadow-card transition duration-300 hover:-translate-y-1"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-forest">
                    {service.code}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2.5 text-forest">
                    <Icon className="h-4 w-4" />
                    <h3 className="font-serif text-xl font-semibold text-ink">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                    {service.description}
                  </p>
                  <a
                    href="#estimate"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:text-ink"
                  >
                    Request an Estimate
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { MapPin, ArrowRight } from "lucide-react";
import { BRAZMAID_INFO } from "../data/brazmaidData";

export default function ServiceAreas() {
  return (
    <section id="areas" className="border-y border-hairline bg-linen py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            Service Areas
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            Bringing a Fresh Standard of Clean Across Florida.
          </h2>
          <p className="mt-4 text-base text-slateMuted">
            BrazMaid proudly serves customers throughout Tampa Bay and Orlando.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-hairline bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                Tampa Bay
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {BRAZMAID_INFO.tampaBayAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-champagne" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-hairline bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                Orlando
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slateMuted">
                {BRAZMAID_INFO.orlandoNote}
              </p>
            </div>
          </div>

          <a
            href="#estimate"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ink"
          >
            Check Service Availability
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[2rem] border border-hairline bg-white p-8 shadow-card">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slateMuted">
                Florida Coverage Region
              </span>
              <span className="rounded-full bg-linen px-3 py-1 text-xs font-semibold text-forest">
                Since 2017
              </span>
            </div>
            <svg
              viewBox="0 0 420 260"
              className="mt-6 h-auto w-full"
              role="img"
              aria-label="Map-style region indicator showing Tampa Bay and Orlando in Florida"
            >
              <path
                d="M120 24 L270 30 L292 98 L352 175 L318 242 L262 222 L238 168 L178 148 L120 156 L92 104 Z"
                fill="#F5F1E9"
                stroke="#D8C6A5"
                strokeWidth="2.5"
              />
              <circle cx="176" cy="146" r="10" fill="#164B3B" />
              <text x="82" y="182" fill="#202A25" fontSize="13" fontWeight="600">
                Tampa Bay
              </text>
              <circle cx="272" cy="122" r="8" fill="#D8C6A5" stroke="#164B3B" strokeWidth="2.5" />
              <text x="288" y="126" fill="#202A25" fontSize="13" fontWeight="600">
                Orlando
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
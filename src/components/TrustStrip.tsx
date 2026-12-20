import { ShieldCheck, Award, CalendarCheck, Star } from "lucide-react";
import { BRAZMAID_INFO } from "../data/brazmaidData";

const items = [
  {
    icon: ShieldCheck,
    label: "Licensed & Insured",
    sub: "Professional cleaning business.",
  },
  {
    icon: Award,
    label: "Women-Owned",
    sub: "A women-owned cleaning company.",
  },
  {
    icon: CalendarCheck,
    label: "Established 2017",
    sub: "Serving Tampa Bay since 2017.",
  },
  {
    icon: Star,
    label: "5.0 Google Rating",
    sub: `Based on ${BRAZMAID_INFO.reviewCount} Google reviews provided by the business.`,
  },
];

export default function TrustStrip() {
  return (
    <section className="border-b border-hairline bg-linen">
      <div className="mx-auto grid max-w-7xl divide-y divide-hairline px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 lg:px-8">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-start gap-4 px-4 py-7">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slateMuted">
                  {item.sub}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
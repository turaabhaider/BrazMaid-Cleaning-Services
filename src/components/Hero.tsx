import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, MapPin } from "lucide-react";
import { BRAZMAID_INFO } from "../data/brazmaidData";

const trustPoints = [
  "Licensed & Insured",
  "Women-Owned Business",
  BRAZMAID_INFO.established,
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-hairline bg-gradient-to-b from-linen/65 via-white to-white py-14 lg:py-24"
    >
      {/* Subtle Champagne Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-12 h-80 w-80 rounded-full bg-champagne/30 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-forest/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          {/* Prototype Credit Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-champagne/80 bg-white/95 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest shadow-sm backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-champagne" />
            <span>{BRAZMAID_INFO.prototypeCredit}</span>
          </div>

          <p className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-slateMuted">
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            Premium Cleaning Services | Florida
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.85rem]">
            A Cleaner Space. A{" "}
            <span className="relative inline-block italic text-forest">
              Better Way to Live.
              <svg
                aria-hidden="true"
                viewBox="0 0 320 14"
                fill="none"
                className="absolute -bottom-2 left-0 w-full text-champagne"
              >
                <path
                  d="M3 10C92 2 228 2 317 10"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-slateMuted sm:text-lg">
            Experience the difference of professional residential and commercial
            cleaning. At BrazMaid, we bring care, consistency, and attention to
            detail to every space we clean.
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#estimate"
              className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_16px_34px_-12px_rgba(22,75,59,0.55)] transition duration-300 hover:-translate-y-0.5 hover:bg-ink"
            >
              Get Your Free Estimate
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="rounded-full border border-champagne/90 bg-white/90 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-linen hover:text-forest"
            >
              Explore Our Services
            </a>
          </div>

          {/* Trust Row */}
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-hairline pt-6 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink/80">
            {trustPoints.map((point, idx) => (
              <span key={point} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span
                    className="h-1 w-1 rounded-full bg-champagne"
                    aria-hidden="true"
                  />
                )}
                {point}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Column — Editorial Framed Photography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          className="relative lg:col-span-6"
        >
          {/* Offset Champagne Frame */}
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 hidden h-full w-full rounded-[2.4rem] border border-champagne/80 bg-linen/50 sm:block"
          />

          {/* Main Image */}
          <div className="group relative overflow-hidden rounded-[2.2rem] border-[6px] border-white shadow-luxury">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
              alt="Luxury living room with cream seating, marble surfaces, and sunlight"
              className="h-[440px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[560px]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
            />
          </div>

          {/* Top-Left Coverage Pill */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-2 top-6 flex items-center gap-2.5 rounded-2xl border border-champagne/60 bg-white/95 px-4 py-2.5 shadow-card backdrop-blur-md sm:-left-6"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-linen text-forest">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slateMuted">
                Coverage
              </p>
              <p className="text-xs font-semibold text-ink">
                Tampa Bay &amp; Orlando
              </p>
            </div>
          </motion.div>

          {/* Bottom Floating Glass Card */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
            className="mt-4 flex items-center gap-4 rounded-2xl border border-champagne/70 bg-white/95 px-6 py-4 shadow-luxury backdrop-blur-md sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-sm"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest text-champagne shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-forest">
                BrazMaid Standard
              </p>
              <p className="mt-0.5 font-serif text-lg font-medium text-ink">
                Your Space, Beautifully Maintained
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
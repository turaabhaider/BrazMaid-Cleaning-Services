import { ArrowRight } from "lucide-react";

export default function RecurringPlans() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            Recurring Care
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Consistency Makes All the Difference.
          </h2>
          <p className="mt-4 text-base text-slateMuted">
            Keep your home looking its best with cleaning schedules that fit your
            lifestyle.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-hairline bg-linen p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              Weekly Cleaning
            </p>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
              Weekly Cleaning
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slateMuted">
              Regular professional cleaning to help maintain a consistently fresh
              home.
            </p>
          </div>

          <div className="rounded-3xl border border-hairline bg-linen p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              Biweekly Cleaning
            </p>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
              Biweekly Cleaning
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slateMuted">
              Convenient recurring cleaning for a beautifully maintained space.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href="#estimate"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ink"
          >
            Find Your Cleaning Schedule
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
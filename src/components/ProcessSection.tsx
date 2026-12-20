import { PROCESS_STEPS } from "../data/brazmaidData";

export default function ProcessSection() {
  return (
    <section id="process" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            Our Simple Process
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Your Cleaner Space Starts Here.
          </h2>
        </div>

        <div className="relative mt-14 grid gap-8 md:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-hairline bg-linen/60 p-8 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-champagne bg-white font-serif text-lg font-semibold text-forest">
                {item.step}
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
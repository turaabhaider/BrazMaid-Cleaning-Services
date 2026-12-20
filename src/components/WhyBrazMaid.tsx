import { WHY_BRAZMAID_ITEMS } from "../data/brazmaidData";

export default function WhyBrazMaid() {
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-white lg:py-28">
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=75"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">
            Why BrazMaid
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Not Just Cleaning. A Commitment to Care.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_BRAZMAID_ITEMS.map((item) => (
            <div
              key={item.number}
              className="rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm"
            >
              <span className="font-serif text-2xl italic text-champagne">
                {item.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
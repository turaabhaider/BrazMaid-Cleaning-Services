import { GALLERY_ITEMS } from "../data/brazmaidData";

export default function GallerySection() {
  return (
    <section className="border-t border-hairline bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            Editorial Gallery
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            A Closer Look at Beautifully Maintained Spaces.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.alt}
              className={`group overflow-hidden rounded-3xl border border-hairline ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105 md:h-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
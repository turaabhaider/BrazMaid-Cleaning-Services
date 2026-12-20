import { useEffect, useState } from "react";
import { Menu, X, Droplets } from "lucide-react";
import { BRAZMAID_INFO } from "../data/brazmaidData";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Process", href: "#process" },
  { label: "Service Areas", href: "#areas" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-hairline transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-card backdrop-blur-md"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 lg:px-8 ${
          scrolled ? "py-3" : "py-4"
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5">
          <Droplets className="h-5 w-5 text-forest" />
          <span className="font-serif text-2xl font-semibold tracking-tight text-ink">
            Braz<span className="text-forest">Maid</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition hover:text-forest"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={BRAZMAID_INFO.phoneHref}
            className="text-sm font-semibold text-ink transition hover:text-forest"
          >
            {BRAZMAID_INFO.phoneDisplay}
          </a>
          <a
            href="#estimate"
            className="rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-ink"
          >
            Get a Free Estimate
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          aria-expanded={open}
          className="rounded-lg border border-hairline p-2 text-ink lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-hairline bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm font-medium text-ink hover:text-forest"
              >
                {item.label}
              </a>
            ))}
            <hr className="my-2 border-hairline" />
            <a
              href={BRAZMAID_INFO.phoneHref}
              className="text-sm font-semibold text-forest"
            >
              {BRAZMAID_INFO.phoneDisplay}
            </a>
            <a
              href="#estimate"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-forest px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              Get a Free Estimate
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
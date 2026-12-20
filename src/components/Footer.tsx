import { Droplets } from "lucide-react";
import { BRAZMAID_INFO } from "../data/brazmaidData";

export default function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <Droplets className="h-5 w-5 text-champagne" />
            <span className="font-serif text-2xl font-semibold">BrazMaid</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Professional residential and commercial cleaning services throughout
            Tampa Bay and Orlando, Florida.
          </p>
          <ul className="mt-5 space-y-1.5 text-xs uppercase tracking-[0.14em] text-champagne">
            <li>Licensed &amp; Insured</li>
            <li>Women-Owned Business</li>
            <li>{BRAZMAID_INFO.established}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold text-champagne">
            Navigation
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li><a href="#home" className="hover:text-champagne">Home</a></li>
            <li><a href="#about" className="hover:text-champagne">About</a></li>
            <li><a href="#services" className="hover:text-champagne">Services</a></li>
            <li><a href="#contact" className="hover:text-champagne">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold text-champagne">
            Services
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li><a href="#services" className="hover:text-champagne">Residential Cleaning</a></li>
            <li><a href="#services" className="hover:text-champagne">Commercial Cleaning</a></li>
            <li><a href="#services" className="hover:text-champagne">Deep Cleaning</a></li>
            <li><a href="#services" className="hover:text-champagne">Recurring Cleaning</a></li>
            <li><a href="#services" className="hover:text-champagne">Condo Cleaning</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold text-champagne">
            Contact
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li>
              <a href={BRAZMAID_INFO.phoneHref} className="hover:text-champagne">
                {BRAZMAID_INFO.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={BRAZMAID_INFO.emailHref} className="hover:text-champagne">
                {BRAZMAID_INFO.email}
              </a>
            </li>
            <li>
              <a
                href={BRAZMAID_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-champagne"
              >
                {BRAZMAID_INFO.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15 py-6 text-center text-xs text-white/70">
        © 2026 BrazMaid. All Rights Reserved.
      </div>
    </footer>
  );
}
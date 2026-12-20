import { Phone, Mail, MapPin, Camera } from "lucide-react";
import { BRAZMAID_INFO } from "../data/brazmaidData";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            Contact
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            We&apos;d Love to Hear From You.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={BRAZMAID_INFO.phoneHref}
            className="rounded-3xl border border-hairline bg-linen/60 p-6 transition hover:border-forest"
          >
            <Phone className="h-5 w-5 text-forest" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slateMuted">
              Phone
            </p>
            <p className="mt-1 font-semibold text-ink">
              {BRAZMAID_INFO.phoneDisplay}
            </p>
          </a>

          <a
            href={BRAZMAID_INFO.emailHref}
            className="rounded-3xl border border-hairline bg-linen/60 p-6 transition hover:border-forest"
          >
            <Mail className="h-5 w-5 text-forest" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slateMuted">
              Email
            </p>
            <p className="mt-1 break-all font-semibold text-ink">
              {BRAZMAID_INFO.email}
            </p>
          </a>

          <div className="rounded-3xl border border-hairline bg-linen/60 p-6">
            <MapPin className="h-5 w-5 text-forest" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slateMuted">
              Location
            </p>
            <p className="mt-1 font-semibold text-ink">
              Tampa Bay &amp; Orlando, Florida.
            </p>
          </div>

          <a
            href={BRAZMAID_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-3xl border border-hairline bg-linen/60 p-6 transition hover:border-forest"
          >
            <Camera className="h-5 w-5 text-forest" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slateMuted">
              Instagram
            </p>
            <p className="mt-1 font-semibold text-ink">
              {BRAZMAID_INFO.instagramHandle}
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
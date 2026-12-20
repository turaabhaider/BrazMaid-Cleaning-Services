import { useState, type FormEvent } from "react";
import { Mail, Phone, CheckCircle2 } from "lucide-react";
import { BRAZMAID_INFO, ESTIMATE_SERVICE_OPTIONS } from "../data/brazmaidData";

interface EstimateFormState {
  fullName: string;
  email: string;
  phone: string;
  propertyType: "Residential" | "Commercial";
  service: string;
  location: string;
  frequency: "One-Time / Deep" | "Weekly" | "Biweekly";
  date: string;
  details: string;
}

const INITIAL_FORM: EstimateFormState = {
  fullName: "",
  email: "",
  phone: "",
  propertyType: "Residential",
  service: ESTIMATE_SERVICE_OPTIONS[0],
  location: "",
  frequency: "One-Time / Deep",
  date: "",
  details: "",
};

export default function EstimateSection() {
  const [submitting, setSubmitting] = useState(false);
  const [prepared, setPrepared] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<EstimateFormState>(INITIAL_FORM);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    setSubmitting(true);

    try {
      const subject = encodeURIComponent(
        `Free Estimate Request — ${form.propertyType} (${form.service})`
      );
      const body = encodeURIComponent(
        [
          `Name: ${form.fullName.trim()}`,
          `Email: ${form.email.trim()}`,
          `Phone: ${form.phone.trim()}`,
          `Property Type: ${form.propertyType}`,
          `Service: ${form.service}`,
          `Location: ${form.location.trim() || "Not specified"}`,
          `Frequency: ${form.frequency}`,
          `Preferred Date: ${form.date || "Flexible"}`,
          `Details: ${form.details.trim() || "None"}`,
        ].join("\n")
      );

      window.location.href = `${BRAZMAID_INFO.emailHref}?subject=${subject}&body=${body}`;
      setPrepared(true);
    } catch {
      setError(
        `Could not open your mail app. Please email ${BRAZMAID_INFO.email} or call ${BRAZMAID_INFO.phoneDisplay}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="estimate" className="bg-linen py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            Free Estimate
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            Let&apos;s Make Your Space Shine.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slateMuted">
            Tell us a little about your cleaning needs. Our team will be happy
            to help you explore the right service for your space.
          </p>

          <div className="mt-8 space-y-4 rounded-3xl border border-hairline bg-white p-6">
            <a
              href={BRAZMAID_INFO.phoneHref}
              className="flex items-center gap-3 text-sm font-semibold text-ink hover:text-forest"
            >
              <Phone className="h-4 w-4 text-forest" />
              {BRAZMAID_INFO.phoneDisplay}
            </a>
            <a
              href={BRAZMAID_INFO.emailHref}
              className="flex items-center gap-3 text-sm font-semibold text-ink hover:text-forest"
            >
              <Mail className="h-4 w-4 text-forest" />
              {BRAZMAID_INFO.email}
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-hairline bg-white p-7 shadow-card lg:col-span-7 sm:p-10">
          {prepared ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-forest" />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                Draft Prepared for Your Mail App
              </h3>
              <p className="mt-2 text-sm text-slateMuted">
                No backend server is connected yet, so submission opens your
                email client addressed to {BRAZMAID_INFO.email}. You can also
                call {BRAZMAID_INFO.phoneDisplay} directly.
              </p>
              <button
                type="button"
                onClick={() => setPrepared(false)}
                className="mt-6 rounded-full border border-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest"
              >
                Edit Estimate Details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700 sm:col-span-2"
                >
                  {error}
                </p>
              )}

              <div>
                <label
                  htmlFor="estimate-full-name"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Full Name *
                </label>
                <input
                  id="estimate-full-name"
                  required
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full rounded-xl border border-hairline px-4 py-3 text-sm outline-none focus:border-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="estimate-email"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Email Address *
                </label>
                <input
                  id="estimate-email"
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-hairline px-4 py-3 text-sm outline-none focus:border-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="estimate-phone"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Phone Number *
                </label>
                <input
                  id="estimate-phone"
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-hairline px-4 py-3 text-sm outline-none focus:border-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="estimate-property-type"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Property Type
                </label>
                <select
                  id="estimate-property-type"
                  value={form.propertyType}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      propertyType: e.target.value as EstimateFormState["propertyType"],
                    })
                  }
                  className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm outline-none focus:border-forest"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="estimate-service"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Cleaning Service
                </label>
                <select
                  id="estimate-service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm outline-none focus:border-forest"
                >
                  {ESTIMATE_SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="estimate-location"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Property Location
                </label>
                <input
                  id="estimate-location"
                  type="text"
                  placeholder="Tampa, Pinellas, Pasco, Orlando..."
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full rounded-xl border border-hairline px-4 py-3 text-sm outline-none focus:border-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="estimate-frequency"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Preferred Cleaning Frequency
                </label>
                <select
                  id="estimate-frequency"
                  value={form.frequency}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      frequency: e.target.value as EstimateFormState["frequency"],
                    })
                  }
                  className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm outline-none focus:border-forest"
                >
                  <option value="One-Time / Deep">One-Time / Deep</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Biweekly">Biweekly</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="estimate-date"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Preferred Appointment Date
                </label>
                <input
                  id="estimate-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full rounded-xl border border-hairline px-4 py-3 text-sm outline-none focus:border-forest"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="estimate-details"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Additional Details
                </label>
                <textarea
                  id="estimate-details"
                  rows={4}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  className="w-full rounded-xl border border-hairline px-4 py-3 text-sm outline-none focus:border-forest"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-ink disabled:opacity-60"
                >
                  {submitting ? "Preparing..." : "Request My Free Estimate"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
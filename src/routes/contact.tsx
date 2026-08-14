import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { SiteShell, PageHero, SectionHeading } from "@/components/site/shared";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Talentflow Hiring Solutions" },
      {
        name: "description",
        content:
          "Ready to scale your team? Reach Talentflow Hiring Solutions in Hyderabad, Telangana. First hire on us — schedule your free trial search today.",
      },
      { property: "og:title", content: "Contact Talentflow Hiring Solutions" },
      {
        property: "og:description",
        content: "Claim your free first hire — get in touch with our team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const hiringDomains = [
  "IT & Software Development",
  "Non-IT & Core Operations",
  "Executive & Management",
  "Healthcare & Medical",
  "Hospitality & Service",
  "Sales, Marketing & Finance",
];

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Ready for API endpoint or SMTP handler wiring post-deploy.
    setSubmitted(true);
  };

  return (
    <SiteShell>
      <PageHero
        eyebrow="Get In Touch"
        title={
          <>
            Ready to <span className="text-gradient">scale your team?</span>
          </>
        }
        sub="Tell us who you're looking for. We'll come back within one business day with a plan and a shortlist preview."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Talentflow HQ" title="Gachibowli, Hyderabad — Serving Clients Globally." />
              <div className="mt-8 space-y-4">
                <InfoRow icon={MapPin} label="Gachibowli, Hyderabad, Telangana · India" />
                <InfoRow icon={Mail} label="hello@talentflow.in" />
                <InfoRow icon={Phone} label="+91 · Contact via form for direct line" />
              </div>
              <div className="mt-10 rounded-2xl bg-navy-deep p-6 text-white/80">
                <div className="text-emerald font-semibold text-sm">First hire on us.</div>
                <p className="mt-2 text-sm leading-relaxed">
                  Your first recruitment is complementary. Zero upfront cost, 60-day replacement —
                  try Talentflow completely risk-free.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={onSubmit}
                className="rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-elegant"
              >
                {submitted ? (
                  <div className="py-16 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald/15 text-emerald">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-navy-deep">
                      Thanks — we've got it.
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      A Talentflow consultant will reach out within one business day.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field name="company" label="Company Name" required />
                      <Field name="contact" label="Contact Person" required />
                      <Field name="email" label="Email" type="email" required />
                      <Field name="phone" label="Phone Number" type="tel" required />
                      <div className="sm:col-span-2">
                        <Label>Hiring Domain</Label>
                        <select
                          name="domain"
                          required
                          defaultValue=""
                          className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-emerald focus:ring-2 focus:ring-emerald/20 outline-none"
                        >
                          <option value="" disabled>
                            Select a domain
                          </option>
                          {hiringDomains.map((d) => (
                            <option key={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <Field name="role" label="Job Role Needed" required />
                      </div>
                      <div className="sm:col-span-2">
                        <Label>Message</Label>
                        <textarea
                          name="message"
                          rows={4}
                          placeholder="Share role details, experience level, timeline..."
                          className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-emerald focus:ring-2 focus:ring-emerald/20 outline-none resize-none"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-navy-deep shadow-glow hover:scale-[1.01] transition-transform"
                    >
                      Send Request <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="mt-3 text-xs text-muted-foreground">
                      By submitting you agree to be contacted by Talentflow about your hiring needs.
                    </p>
                  </>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function InfoRow({ icon: Icon, label }: { icon: typeof MapPin; label: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-navy-deep">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
        <Icon className="h-4 w-4" />
      </span>
      {label}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs font-semibold uppercase tracking-wider text-navy-deep/70">
      {children}
    </label>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-emerald focus:ring-2 focus:ring-emerald/20 outline-none"
      />
    </div>
  );
}

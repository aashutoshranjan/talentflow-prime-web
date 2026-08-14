import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Target, Heart, Sparkles } from "lucide-react";
import { SiteShell, PageHero, SectionHeading } from "@/components/site/shared";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Talentflow Hiring Solutions" },
      {
        name: "description",
        content:
          "Talentflow is a Hyderabad-based recruitment firm built on speed, precision, and a genuine partnership with the businesses we hire for.",
      },
      { property: "og:title", content: "About Talentflow Hiring Solutions" },
      {
        property: "og:description",
        content: "A premier recruitment partner built on speed, precision and partnership.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const pillars = [
  {
    icon: Target,
    title: "Precision-first",
    desc: "Every shortlist is calibrated to your role, culture and timeline — no volume, only relevance.",
  },
  {
    icon: Heart,
    title: "Partnership over transaction",
    desc: "We win when your hire succeeds. That's why we back every placement with a 60-day guarantee.",
  },
  {
    icon: Sparkles,
    title: "Boutique execution",
    desc: "Senior recruiters own your search end-to-end. No account juggling, no handoffs, no fluff.",
  },
];

function About() {
  return (
    <SiteShell>
      <PageHero
        eyebrow={
          <>
            <MapPin className="h-3.5 w-3.5 text-emerald" /> About Talentflow
          </>
        }
        title={
          <>
            Recruitment, <span className="text-gradient">engineered from Hyderabad.</span>
          </>
        }
        sub="We're a boutique recruitment firm helping ambitious teams across India hire high-performing professionals — faster, cheaper, and with zero upfront risk."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our Story"
              title="Built for the way modern teams actually hire."
              sub="Talentflow Hiring Solutions was founded to solve a simple problem: quality recruitment shouldn't be slow, expensive, or a leap of faith."
            />
            <p className="mt-6 text-muted-foreground leading-relaxed">
              From our headquarters in Hyderabad, Telangana, we support startups, SMEs and enterprises
              across India. Our recruiters combine deep local networks with pan-India sourcing to
              deliver pre-vetted candidates — usually within days, not weeks.
            </p>
            <div className="mt-8 flex gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-3 text-sm font-semibold text-navy-deep shadow-glow"
              >
                Start a search <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-navy-deep"
              >
                Our services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl bg-card border border-border p-6 hover:border-emerald/50 transition"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-deep text-emerald">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy-deep">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-navy-deep text-white p-6 sm:col-span-2">
              <div className="text-emerald text-xs font-semibold uppercase tracking-wider">
                Our promise
              </div>
              <p className="mt-3 text-lg leading-relaxed">
                Your first hire is on us. Try Talentflow risk-free — pay only when you're convinced.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

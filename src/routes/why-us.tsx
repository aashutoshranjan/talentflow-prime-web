import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ShieldCheck, Wallet, Zap, MapPin } from "lucide-react";
import { SiteShell, PageHero, SectionHeading } from "@/components/site/shared";

export const Route = createFileRoute("/why-us")({
  head: () => ({
    meta: [
      { title: "Why Skillzenloop — Recruitment Built for Outcomes" },
      {
        name: "description",
        content:
          "60-day replacement guarantee, market-leading affordability, and pan-India reach — four commitments that make Skillzenloop the partner ambitious teams keep coming back to.",
      },
      { property: "og:title", content: "Why Choose Skillzenloop" },
      {
        property: "og:description",
        content: "60-day guarantee, affordable pricing, speed and pan-India reach.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhyUs,
});

const values = [
  {
    icon: ShieldCheck,
    title: "60-Day Replacement Guarantee",
    desc: "Complete peace of mind for every hire. If it doesn't work out, we replace — no questions asked.",
  },
  {
    icon: Wallet,
    title: "Market-Leading Affordability",
    desc: "Premium recruitment tailored for startups, SMEs, and enterprises at competitive pricing.",
  },
  {
    icon: Zap,
    title: "Speed & Precision",
    desc: "Pre-vetted candidates delivered within days, not weeks. No fluff, no filler resumes.",
  },
  {
    icon: MapPin,
    title: "Local Roots, Pan-India Reach",
    desc: "Deep engineering networks in Hyderabad paired with nationwide sourcing capability.",
  },
];

function WhyUs() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Why Skillzenloop"
        title={
          <>
            Four reasons teams <span className="text-gradient">keep coming back.</span>
          </>
        }
        sub="Recruitment engineered for outcomes, not resumes — with a guarantee that puts your risk to zero."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 gap-5">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="rounded-2xl bg-card border border-border p-7 hover:border-emerald/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <v.icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-navy-deep">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Skillzenloop Difference"
            title="Every hire, backed by a written guarantee."
          />
          <ul className="mt-8 grid sm:grid-cols-2 gap-3">
            {[
              "First recruitment complementary — no upfront risk",
              "Senior recruiters, never account juggling",
              "Pre-vetted candidates, not resume dumps",
              "60-day replacement guarantee on every placement",
              "Transparent, market-competitive pricing",
              "Weekly delivery cadence with hiring managers",
            ].map((h) => (
              <li
                key={h}
                className="flex items-start gap-3 rounded-xl bg-card border border-border p-4"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald mt-0.5 shrink-0" />
                <span className="text-sm text-navy-deep font-medium">{h}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-navy-deep shadow-glow"
            >
              Claim your free first hire <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

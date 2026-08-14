import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  MapPin,
  Gift,
  Clock,
  ShieldCheck,
  Wallet,
  CheckCircle2,
} from "lucide-react";
import { SiteShell, SectionHeading } from "@/components/site/shared";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Talentflow Hiring Solutions — Hire Top Talent 2x Faster" },
      {
        name: "description",
        content:
          "Premier recruitment firm in Hyderabad, Telangana. Zero upfront risk, 60-day replacement guarantee, and pan-India talent sourcing.",
      },
      { property: "og:title", content: "Talentflow Hiring Solutions — Hire Top Talent 2x Faster" },
      {
        property: "og:description",
        content: "Premier recruitment firm in Hyderabad, Telangana. Zero upfront risk, 60-day replacement guarantee, and pan-India talent sourcing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const heroFeatures = [
  { icon: Gift, title: "1st Hire Free", desc: "Test our service, risk-free" },
  { icon: Clock, title: "Fast Turnaround", desc: "Candidates within days" },
  { icon: ShieldCheck, title: "60-Day Guarantee", desc: "Replacement assured" },
  { icon: Wallet, title: "Affordable Rates", desc: "Premium at market pricing" },
];

const highlights = [
  "Pre-vetted candidates delivered in days",
  "60-day free replacement on every hire",
  "Startup-friendly, enterprise-grade quality",
  "Pan-India sourcing from our Hyderabad HQ",
];

function Home() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-emerald/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-cyan-glow/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center animate-fade-in">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-white/90">
              <MapPin className="h-3.5 w-3.5 text-emerald" />
              Based in Gachibowli, Hyderabad · Serving Clients Globally
            </span>
            <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05]">
              Hire Top Talent <span className="text-gradient">2x Faster</span> —
              <br className="hidden sm:block" /> Zero Upfront Risk.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Talentflow Hiring Solutions connects companies with high-performing professionals across
              IT, Non-IT, Management, Healthcare, and Hospitality.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-navy-deep shadow-glow hover:scale-[1.02] transition-transform"
              >
                Get Your First Hire Free
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition"
              >
                Explore Our Services
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {heroFeatures.map((f, i) => (
                <div
                  key={f.title}
                  className="glass rounded-2xl p-4 sm:p-5 text-left animate-fade-in"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <f.icon className="h-5 w-5 text-emerald" />
                  <div className="mt-3 text-sm font-semibold text-white">{f.title}</div>
                  <div className="mt-1 text-xs text-white/60">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trial banner */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-navy-deep p-8 sm:p-14 shadow-elegant">
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald/25 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-glow/20 blur-3xl" />
            <div className="relative grid lg:grid-cols-5 gap-8 items-center">
              <div className="lg:col-span-3">
                <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-emerald">
                  <Gift className="h-3.5 w-3.5" /> Zero-Risk Trial
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                  Experience Talentflow Quality with{" "}
                  <span className="text-gradient">Zero Risk.</span>
                </h2>
                <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-xl">
                  We're so confident in our hiring precision that we offer your first candidate
                  recruitment completely complementary. See the quality of our candidates before
                  making any long-term commitment.
                </p>
              </div>
              <div className="lg:col-span-2 flex lg:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-4 text-base font-semibold text-navy-deep shadow-glow hover:scale-[1.02] transition-transform"
                >
                  Schedule Your Free Trial Search
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="py-20 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <SectionHeading
            eyebrow="Why teams choose us"
            title="Recruitment engineered for outcomes, not resumes."
            sub="A boutique search partner delivering enterprise-grade quality — with a guarantee that puts your risk to zero."
          />
          <ul className="grid sm:grid-cols-2 gap-4">
            {highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-3 rounded-2xl bg-card border border-border p-5"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald mt-0.5 shrink-0" />
                <span className="text-sm text-navy-deep font-medium">{h}</span>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-2 flex flex-wrap gap-3">
            <Link
              to="/domains"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-deep px-5 py-3 text-sm font-semibold text-white hover:bg-navy transition"
            >
              See our domain expertise <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/why-us"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-navy-deep hover:border-emerald/50 transition"
            >
              Why Talentflow
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

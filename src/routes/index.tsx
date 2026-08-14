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
      { title: "Talentflow — IT Services, Software & Cloud Company in Hyderabad" },
      {
        name: "description",
        content:
          "Talentflow is an IT services company in Gachibowli, Hyderabad building software, cloud, data and AI solutions — plus mentor-led internship programs.",
      },
      { property: "og:title", content: "Talentflow — IT Services, Software & Cloud Company in Hyderabad" },
      {
        property: "og:description",
        content: "Talentflow is an IT services company in Gachibowli, Hyderabad building software, cloud, data and AI solutions — plus mentor-led internship programs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const heroFeatures = [
  { icon: Gift, title: "Free Discovery Call", desc: "Scope your build, risk-free" },
  { icon: Clock, title: "Rapid Delivery", desc: "Working software in weeks" },
  { icon: ShieldCheck, title: "60-Day Warranty", desc: "Post-launch support included" },
  { icon: Wallet, title: "Transparent Pricing", desc: "Enterprise quality, fair rates" },
];

const highlights = [
  "Product-grade engineering squads on demand",
  "60-day post-launch warranty on every release",
  "Startup-friendly, enterprise-grade architecture",
  "Engineered from our Gachibowli, Hyderabad HQ",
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
              Ship Software <span className="text-gradient">2x Faster</span> —
              <br className="hidden sm:block" /> Engineered to Last.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Talentflow is a full-stack IT services company building web and mobile products, cloud
              platforms, data pipelines and AI solutions for teams across the globe.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-navy-deep shadow-glow hover:scale-[1.02] transition-transform"
              >
                Book a Free Consultation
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
                  <Gift className="h-3.5 w-3.5" /> Internship Program
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                  Launch Your Tech Career with{" "}
                  <span className="text-gradient">Talentflow.</span>
                </h2>
                <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-xl">
                  Join our mentor-led internship program in full stack development, cloud, data
                  and AI. Work on live client projects, get reviewed by senior engineers, and earn
                  a verifiable completion certificate.
                </p>
              </div>
              <div className="lg:col-span-2 flex lg:justify-end">
                <Link
                  to="/internship"
                  className="inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-4 text-base font-semibold text-navy-deep shadow-glow hover:scale-[1.02] transition-transform"
                >
                  Apply for an Internship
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
            title="Technology engineered for outcomes, not slide decks."
            sub="A boutique engineering partner delivering enterprise-grade software — with a warranty that puts your risk to zero."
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
              See our tech capabilities <ArrowRight className="h-4 w-4" />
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

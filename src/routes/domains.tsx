import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Code2,
  Factory,
  Briefcase,
  HeartPulse,
  UtensilsCrossed,
  LineChart,
} from "lucide-react";
import { SiteShell, PageHero, SectionHeading } from "@/components/site/shared";

export const Route = createFileRoute("/domains")({
  head: () => ({
    meta: [
      { title: "Technology Capabilities — Skillzenloop IT Services Hyderabad" },
      {
        name: "description",
        content:
          "Engineering depth across software development, cloud, data & AI, and the industries we build for — healthcare, hospitality, manufacturing and finance.",
      },
      { property: "og:title", content: "Technology Capabilities — Skillzenloop" },
      {
        property: "og:description",
        content: "Specialist engineering teams across six core capability areas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Domains,
});

const domains = [
  {
    icon: Code2,
    title: "IT & Software Development",
    desc: "Web, mobile and platform engineering across modern stacks.",
    roles: ["React & Next.js", "Node / Java / Python", "Mobile (iOS & Android)", "API & Integrations"],
  },
  {
    icon: Factory,
    title: "Cloud & Infrastructure",
    desc: "Cloud migration, DevOps automation and reliability engineering.",
    roles: ["AWS / Azure / GCP", "Kubernetes", "CI/CD Pipelines", "SRE & Monitoring"],
  },
  {
    icon: Briefcase,
    title: "Data, AI & Analytics",
    desc: "Data platforms, dashboards and applied AI for real decisions.",
    roles: ["Data Engineering", "BI & Dashboards", "ML & LLM Apps", "Automation"],
  },
  {
    icon: HeartPulse,
    title: "Healthcare Technology",
    desc: "HIS, patient portals and compliant health data systems.",
    roles: ["Patient Portals", "HIS Integrations", "Telehealth Apps", "Health Analytics"],
  },
  {
    icon: UtensilsCrossed,
    title: "Hospitality & Commerce",
    desc: "Booking engines, POS and digital guest experiences.",
    roles: ["Booking Platforms", "E-commerce", "POS Integrations", "Loyalty Apps"],
  },
  {
    icon: LineChart,
    title: "Enterprise & Fintech",
    desc: "CRM, ERP and secure financial applications.",
    roles: ["CRM & ERP", "Payments", "Compliance & Security", "Reporting"],
  },
];

function Domains() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Technology Capabilities"
        title={
          <>
            Deep engineering across every <span className="text-gradient">stack that matters.</span>
          </>
        }
        sub="From cloud infrastructure to AI products, our engineers live and breathe the technologies they build with."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Six Core Capabilities"
            title="Where Skillzenloop delivers, consistently."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {domains.map((d) => (
              <div
                key={d.title}
                className="group relative overflow-hidden rounded-2xl bg-card p-7 border border-border hover:border-emerald/50 hover:shadow-elegant transition-all"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-cta scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-deep text-emerald">
                  <d.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy-deep">{d.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {d.roles.map((r) => (
                    <span
                      key={r}
                      className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-navy-deep/70"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-navy-deep p-8 sm:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold">
                Not sure if your role fits?
              </h3>
              <p className="mt-2 text-white/70 max-w-lg">
                We hire across niche and cross-functional roles too. Tell us what you need — we'll
                come back with a plan.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-navy-deep shadow-glow"
            >
              Talk to a recruiter <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

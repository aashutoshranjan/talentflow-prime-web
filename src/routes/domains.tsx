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
      { title: "Domain Expertise — Talentflow Hiring Solutions" },
      {
        name: "description",
        content:
          "Deep recruiter specialisation across IT, Non-IT, Executive Leadership, Healthcare, Hospitality and Sales, Marketing & Finance.",
      },
      { property: "og:title", content: "Domain Expertise — Talentflow" },
      {
        property: "og:description",
        content: "Specialist recruiters across six core industry verticals.",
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
    desc: "Full-stack, cloud, DevOps, data & AI specialists.",
    roles: ["Software Engineers", "DevOps / SRE", "Data & AI Engineers", "Product & Design"],
  },
  {
    icon: Factory,
    title: "Non-IT & Core Operations",
    desc: "Manufacturing, logistics, engineering & plant leadership.",
    roles: ["Plant Managers", "Supply Chain", "Quality & Safety", "Engineering Leads"],
  },
  {
    icon: Briefcase,
    title: "Executive & Management",
    desc: "CXO, VP and Director-level leadership search.",
    roles: ["CEO / COO", "VP / Director", "Business Heads", "Functional Leaders"],
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Medical",
    desc: "Clinicians, allied health & hospital administration.",
    roles: ["Doctors & Consultants", "Nursing Leads", "Allied Health", "Hospital Ops"],
  },
  {
    icon: UtensilsCrossed,
    title: "Hospitality & Service",
    desc: "Hotels, restaurants, luxury & guest experience.",
    roles: ["General Managers", "F&B Leaders", "Front Office", "Chefs & Culinary"],
  },
  {
    icon: LineChart,
    title: "Sales, Marketing & Finance",
    desc: "Revenue, growth, brand & finance leaders.",
    roles: ["Sales & BD", "Growth & Marketing", "Finance & FP&A", "Accounts & Audit"],
  },
];

function Domains() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Domain Expertise"
        title={
          <>
            Deep specialists across every <span className="text-gradient">industry that matters.</span>
          </>
        }
        sub="From boardrooms to hospital floors, our recruiters live and breathe the domains they hire for."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Six Core Verticals"
            title="Where Talentflow delivers, consistently."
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

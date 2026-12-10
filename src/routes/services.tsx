import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  FileText,
  Users,
  Handshake,
  Rocket,
  Briefcase,
  Search,
  Target,
} from "lucide-react";
import { SiteShell, PageHero, SectionHeading } from "@/components/site/shared";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "IT Services — Software, Cloud & AI | Skillzenloop Hyderabad" },
      {
        name: "description",
        content:
          "Custom software development, cloud & DevOps, data and AI engineering from our Hyderabad team — delivered with a 60-day post-launch warranty.",
      },
      { property: "og:title", content: "IT Services — Software, Cloud & AI | Skillzenloop Hyderabad" },
      {
        property: "og:description",
        content:
          "Custom software, cloud, data and AI engineering backed by a 60-day post-launch warranty.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const services = [
  {
    icon: Search,
    title: "Custom Software Development",
    desc: "Web and mobile products built end-to-end — discovery, architecture, delivery and support.",
    points: ["React & Next.js frontends", "Node / Java / Python APIs", "Mobile apps & integrations"],
  },
  {
    icon: Briefcase,
    title: "Cloud & DevOps Engineering",
    desc: "Cloud migration, infrastructure-as-code and CI/CD pipelines that make releases boring.",
    points: ["AWS / Azure / GCP", "Kubernetes & Docker", "Monitoring & cost control"],
  },
  {
    icon: Target,
    title: "Data, AI & Automation",
    desc: "Data platforms, analytics dashboards and applied AI that turn operations into advantage.",
    points: ["Data pipelines & warehouses", "LLM & ML integrations", "Workflow automation"],
  },
];

const steps = [
  { icon: FileText, title: "Discovery", desc: "Share your goals, scope and timeline." },
  { icon: Users, title: "Blueprint & Squad", desc: "Architecture, estimate and a dedicated team." },
  { icon: Handshake, title: "Build in Sprints", desc: "Weekly demos, transparent progress." },
  { icon: Rocket, title: "Launch & Support", desc: "60-day post-launch warranty built in." },
];

function Services() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            IT services, <span className="text-gradient">engineered for your roadmap.</span>
          </>
        }
        sub="From a single product build to scaling an entire platform — Skillzenloop delivers software with speed, precision and a warranty."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Three ways we build with you."
            sub="Every engagement is led by a senior engineer who owns delivery end-to-end."
          />
          <div className="mt-14 grid md:grid-cols-3 gap-5">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border p-7 hover:border-emerald/50 hover:shadow-elegant transition-all"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-cta scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-deep text-emerald">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy-deep">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <ul className="mt-5 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-navy-deep/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-navy-deep relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            light
            title={
              <>
                From brief to launch in <span className="text-gradient">four crisp steps.</span>
              </>
            }
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={s.title} className="relative glass rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cta text-navy-deep">
                    <s.icon className="h-5 w-5" strokeWidth={2.5} />
                  </div>
                  <span className="text-4xl font-bold text-white/10">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-navy-deep shadow-glow"
            >
              Book a free consultation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

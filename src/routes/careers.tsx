import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Briefcase, Clock, Sparkles } from "lucide-react";
import { SiteShell, PageHero, SectionHeading, APPLY_URL } from "@/components/site/shared";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Join Talentflow Hiring Solutions" },
      {
        name: "description",
        content:
          "Explore open roles at Talentflow Hiring Solutions and apply through our official application form. Based in Hyderabad, Telangana — hiring pan-India.",
      },
      { property: "og:title", content: "Careers at Talentflow Hiring Solutions" },
      {
        property: "og:description",
        content: "Open roles at a fast-growing recruitment firm based in Hyderabad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Careers,
});

const openings = [
  {
    title: "Senior Recruitment Consultant",
    location: "Hyderabad, Telangana",
    type: "Full-time",
    desc: "Own end-to-end searches for IT and non-IT mandates across pan-India clients.",
  },
  {
    title: "Talent Sourcing Specialist",
    location: "Hyderabad / Remote",
    type: "Full-time",
    desc: "Build sourcing pipelines across LinkedIn, portals and networks for niche roles.",
  },
  {
    title: "Client Partnerships Manager",
    location: "Hyderabad, Telangana",
    type: "Full-time",
    desc: "Grow key accounts, own delivery quality, and expand Talentflow's client footprint.",
  },
  {
    title: "Healthcare Recruitment Lead",
    location: "Remote (India)",
    type: "Full-time",
    desc: "Lead clinician, allied health and hospital operations searches across the country.",
  },
];

const perks = [
  { icon: Sparkles, title: "High ownership", desc: "Own mandates end-to-end from day one." },
  { icon: Briefcase, title: "Real career growth", desc: "Fast-tracked leadership paths." },
  { icon: MapPin, title: "Pan-India exposure", desc: "Work with clients across every industry." },
  { icon: Clock, title: "Flexibility", desc: "Hybrid-friendly, outcomes over hours." },
];

function ApplyButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={APPLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-3 text-sm font-semibold text-navy-deep shadow-glow hover:scale-[1.02] transition-transform " +
        className
      }
    >
      Apply Now <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

function Careers() {
  return (
    <SiteShell>
      <PageHero
        eyebrow={
          <>
            <Briefcase className="h-3.5 w-3.5 text-emerald" /> We're Hiring
          </>
        }
        title={
          <>
            Build a career in <span className="text-gradient">modern recruitment.</span>
          </>
        }
        sub="Join a boutique, fast-growing recruitment firm where senior recruiters own their mandates — and every hire matters."
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <SectionHeading eyebrow="Open Roles" title="Currently hiring across Talentflow." />
            <ApplyButton />
          </div>

          <div className="mt-12 grid gap-4">
            {openings.map((o) => (
              <div
                key={o.title}
                className="group rounded-2xl bg-card border border-border p-6 sm:p-7 hover:border-emerald/50 hover:shadow-elegant transition-all flex flex-col md:flex-row md:items-center gap-5"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {o.location}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/60" />
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {o.type}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-navy-deep">{o.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    {o.desc}
                  </p>
                </div>
                <ApplyButton />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Life at Talentflow"
            title="What you'll actually get here."
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {perks.map((p) => (
              <div key={p.title} className="rounded-2xl bg-card border border-border p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-deep">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-navy-deep p-8 sm:p-14 text-center shadow-elegant">
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald/25 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-glow/20 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Don't see the right role? <span className="text-gradient">Apply anyway.</span>
              </h2>
              <p className="mt-4 text-white/70 max-w-xl mx-auto">
                We're always meeting sharp recruiters, sourcers and operators. Submit the form and
                we'll reach out when a fit opens up.
              </p>
              <div className="mt-8 flex justify-center">
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-navy-deep shadow-glow hover:scale-[1.02] transition-transform"
                >
                  Apply Now <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

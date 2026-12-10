import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Code2, Cloud, BrainCircuit, ShieldCheck } from "lucide-react";
import { SiteShell, PageHero, SectionHeading } from "@/components/site/shared";

export const Route = createFileRoute("/internship")({
  head: () => ({
    meta: [
      { title: "Internship Program — Skillzenloop Technologies, Hyderabad" },
      {
        name: "description",
        content:
          "Apply for the Skillzenloop internship program in software development, cloud, data and AI. Mentor-led training, live projects and certification from our Hyderabad tech campus.",
      },
      { property: "og:title", content: "Internship Program — Skillzenloop Technologies" },
      {
        property: "og:description",
        content:
          "Mentor-led internships in software development, cloud, data and AI. Apply online in under a minute.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Internship,
});

const positions = [
  "Full Stack Development",
  "Frontend Development (React)",
  "Backend Development (Node/Java/Python)",
  "Cloud & DevOps Engineering",
  "Data Analytics",
  "Artificial Intelligence & Machine Learning",
  "Cyber Security",
  "UI/UX Design",
  "Software Testing / QA",
  "Business Analyst",
];

const tracks = [
  { icon: Code2, title: "Engineering Tracks", desc: "Full stack, frontend, backend and QA with real product codebases." },
  { icon: Cloud, title: "Cloud & DevOps", desc: "CI/CD, containers and cloud deployments on live environments." },
  { icon: BrainCircuit, title: "Data & AI", desc: "Analytics, ML pipelines and applied AI capstone projects." },
  { icon: ShieldCheck, title: "Mentor-Led", desc: "A dedicated mentor, weekly reviews and a verifiable certificate." },
];

function Internship() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    navigate({ to: "/payment" });
  }

  return (
    <SiteShell>
      <PageHero
        eyebrow={
          <>
            <GraduationCap className="h-3.5 w-3.5 text-emerald" /> Internship Program
          </>
        }
        title={
          <>
            Build real software with <span className="text-gradient">engineers, not slideshows.</span>
          </>
        }
        sub="A structured, mentor-led internship at Skillzenloop — live projects, code reviews, cloud deployments and a verifiable completion certificate."
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="What you get"
              title="An internship that actually ships."
              sub="Every intern joins a squad, owns a module and deploys it — guided end-to-end by a dedicated mentor."
            />
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {tracks.map((t) => (
                <div key={t.title} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-deep text-emerald">
                    <t.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-navy-deep">{t.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-elegant"
            >
              <h2 className="text-2xl font-bold text-navy-deep">Internship Application</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill in your details below. After submitting, you'll be taken to the enrollment
                payment page.
              </p>

              <div className="mt-7 grid sm:grid-cols-2 gap-4">
                <Field name="name" label="Full Name" placeholder="Your full name" required />
                <Field
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
                <div className="sm:col-span-2">
                  <Label>Internship Position</Label>
                  <select
                    name="position"
                    required
                    defaultValue=""
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-emerald focus:ring-2 focus:ring-emerald/20"
                  >
                    <option value="" disabled>
                      Select a position
                    </option>
                    {positions.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <Field name="location" label="Location" placeholder="City, State" required />
                <Field name="startDate" label="Preferred Starting Date" type="date" required />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cta px-6 py-4 text-base font-semibold text-navy-deep shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-70"
              >
                Submit & Continue to Payment <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Submitting takes you to the secure enrollment payment page.
              </p>
            </form>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-sm font-medium text-navy-deep">{children}</label>;
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-emerald focus:ring-2 focus:ring-emerald/20"
      />
    </div>
  );
}

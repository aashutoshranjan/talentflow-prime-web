import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Sparkles,
  Clock,
  ShieldCheck,
  Wallet,
  Gift,
  MapPin,
  Code2,
  Factory,
  Briefcase,
  HeartPulse,
  UtensilsCrossed,
  LineChart,
  CheckCircle2,
  FileText,
  Users,
  Handshake,
  Rocket,
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Instagram,
  Menu,
  X,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Talentflow Hiring Solutions — Hire Top Talent 2x Faster" },
      {
        name: "description",
        content:
          "Premier recruitment firm in Ranchi, Jharkhand. Zero upfront risk, 60-day replacement guarantee, and pan-India talent sourcing across IT, Healthcare, Hospitality & more.",
      },
      { property: "og:title", content: "Talentflow Hiring Solutions" },
      {
        property: "og:description",
        content:
          "Hire top-performing professionals 2x faster with zero upfront risk. Your first hire is on us.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Domains", href: "#domains" },
  { label: "Contact", href: "#contact" },
];

const heroFeatures = [
  { icon: Gift, title: "1st Hire Free", desc: "Test our service, risk-free" },
  { icon: Clock, title: "Fast Turnaround", desc: "Candidates within days" },
  { icon: ShieldCheck, title: "60-Day Guarantee", desc: "Replacement assured" },
  { icon: Wallet, title: "Affordable Rates", desc: "Premium at market pricing" },
];

const domains = [
  {
    icon: Code2,
    title: "IT & Software Development",
    desc: "Full-stack, cloud, DevOps, data & AI specialists.",
  },
  {
    icon: Factory,
    title: "Non-IT & Core Operations",
    desc: "Manufacturing, logistics, engineering & plant leadership.",
  },
  {
    icon: Briefcase,
    title: "Executive & Management",
    desc: "CXO, VP and senior leadership search.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Medical",
    desc: "Clinicians, allied health & hospital administration.",
  },
  {
    icon: UtensilsCrossed,
    title: "Hospitality & Service",
    desc: "Hotels, restaurants, luxury & guest experience.",
  },
  {
    icon: LineChart,
    title: "Sales, Marketing & Finance",
    desc: "Revenue, growth, brand & finance leaders.",
  },
];

const values = [
  {
    title: "60-Day Replacement Guarantee",
    desc: "Complete peace of mind for every hire. If it doesn't work out, we replace — no questions asked.",
  },
  {
    title: "Market-Leading Affordability",
    desc: "Premium recruitment tailored for startups, SMEs, and enterprises at competitive pricing.",
  },
  {
    title: "Speed & Precision",
    desc: "Pre-vetted candidates delivered within days, not weeks. No fluff, no filler resumes.",
  },
  {
    title: "Local Roots, Pan-India Reach",
    desc: "Deep networks in Jharkhand paired with nationwide sourcing capability.",
  },
];

const steps = [
  { icon: FileText, title: "Submit Requirement", desc: "Share the role, must-haves and timeline." },
  { icon: Users, title: "Get Top Candidates", desc: "Pre-screened shortlist within days." },
  { icon: Handshake, title: "Interview & Select", desc: "Meet finalists, we coordinate everything." },
  { icon: Rocket, title: "Onboard Risk-Free", desc: "60-day replacement coverage built in." },
];

function Landing() {
  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <TrialBanner />
      <Domains />
      <WhyUs />
      <Process />
      <ContactSection />
      <Footer />
    </div>
  );
}

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5 font-display font-bold text-lg">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-cta shadow-glow">
        <Sparkles className="h-5 w-5 text-navy-deep" strokeWidth={2.5} />
      </span>
      <span className={dark ? "text-white" : "text-navy-deep"}>
        Talent<span className="text-gradient">flow</span>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="glass-light rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between shadow-sm">
          <Logo />
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-navy/80 hover:text-emerald transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-cta px-4 py-2.5 text-sm font-semibold text-navy-deep shadow-glow hover:opacity-90 transition"
            >
              Claim Free First Hire <ArrowRight className="h-4 w-4" />
            </a>
            <button
              className="lg:hidden p-2 rounded-lg text-navy-deep"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden mt-2 glass-light rounded-2xl p-4 animate-fade-in">
            <nav className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-navy-deep hover:bg-emerald/10"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cta px-4 py-2.5 text-sm font-semibold text-navy-deep"
              >
                Claim Free First Hire
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero pt-32 pb-24 sm:pt-40 sm:pb-32">
      {/* decorative grid */}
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
            Based in Ranchi, Jharkhand · Serving Pan-India
          </span>
          <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05]">
            Hire Top Talent <span className="text-gradient">2x Faster</span> —<br className="hidden sm:block" />{" "}
            Zero Upfront Risk.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Talentflow Hiring Solutions connects companies with high-performing professionals across IT,
            Non-IT, Management, Healthcare, and Hospitality.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-navy-deep shadow-glow hover:scale-[1.02] transition-transform"
            >
              Get Your First Hire Free
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#domains"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition"
            >
              Explore Our Services
            </a>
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
  );
}

function TrialBanner() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-background">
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
                We're so confident in our hiring precision that we offer your first candidate recruitment
                completely complementary. See the quality of our candidates before making any long-term
                commitment.
              </p>
            </div>
            <div className="lg:col-span-2 flex lg:justify-end">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-4 text-base font-semibold text-navy-deep shadow-glow hover:scale-[1.02] transition-transform"
              >
                Schedule Your Free Trial Search
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald">{eyebrow}</div>
      <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep">{title}</h2>
      {sub && <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{sub}</p>}
    </div>
  );
}

function Domains() {
  return (
    <section id="domains" className="py-20 sm:py-28 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Domain Expertise"
          title="Deep specialists across every industry that matters."
          sub="From boardrooms to hospital floors, our recruiters live and breathe the domains they hire for."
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why Talentflow"
              title="Recruitment engineered for outcomes, not resumes."
              sub="Four commitments that make us the partner ambitious teams keep coming back to."
            />
          </div>
          <div id="services" className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="rounded-2xl bg-card border border-border p-6 hover:border-emerald/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-emerald">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy-deep">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-20 sm:py-28 bg-navy-deep relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]" style={{
        backgroundImage: "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald">
            How It Works
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            From brief to onboard in <span className="text-gradient">four crisp steps.</span>
          </h2>
        </div>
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
      </div>
    </section>
  );
}

function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Ready for API endpoint or SMTP handler wiring post-deploy.
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get In Touch"
              title="Ready to Scale Your Team?"
              sub="Tell us who you're looking for. We'll come back within one business day with a plan and a shortlist preview."
            />
            <div className="mt-8 space-y-4">
              <InfoRow icon={MapPin} label="Ranchi, Jharkhand · Serving Pan-India" />
              <InfoRow icon={Mail} label="hello@talentflow.in" />
              <InfoRow icon={Phone} label="+91 · Contact via form for direct line" />
            </div>
            <div className="mt-10 rounded-2xl bg-navy-deep p-6 text-white/80">
              <div className="text-emerald font-semibold text-sm">First hire on us.</div>
              <p className="mt-2 text-sm leading-relaxed">
                Your first recruitment is complementary. Zero upfront cost, 60-day replacement — try
                Talentflow completely risk-free.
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
                  <h3 className="mt-5 text-xl font-semibold text-navy-deep">Thanks — we've got it.</h3>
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
                        {domains.map((d) => (
                          <option key={d.title}>{d.title}</option>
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
  return <label className="text-xs font-semibold uppercase tracking-wider text-navy-deep/70">{children}</label>;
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

function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Logo dark />
            <p className="mt-4 text-sm max-w-sm leading-relaxed">
              Talentflow Hiring Solutions is a premier recruitment partner based in Ranchi, Jharkhand,
              serving businesses across India with speed, precision, and a 60-day guarantee.
            </p>
          </div>
          <div>
            <div className="text-white font-semibold text-sm">Quick Links</div>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-emerald transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-white font-semibold text-sm">Connect</div>
            <div className="mt-4 flex gap-3">
              <SocialLink icon={Linkedin} />
              <SocialLink icon={Twitter} />
              <SocialLink icon={Instagram} />
            </div>
            <div className="mt-6 text-sm">Ranchi, Jharkhand — India</div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Talentflow Hiring Solutions. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-emerald">Privacy Policy</a>
            <a href="#" className="hover:text-emerald">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon: Icon }: { icon: typeof Linkedin }) {
  return (
    <a
      href="#"
      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 hover:bg-emerald hover:text-navy-deep transition-colors"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}

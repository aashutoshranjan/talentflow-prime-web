import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  Linkedin,
  Twitter,
  Instagram,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";

export const COMPANY_ADDRESS =
  "45E/3, Behind Vyshnavi Cynosure, Telecom Nagar, Gachibowli, Hyderabad, Telangana 500032";

export const SUPPORT_EMAIL = "support@enerzcloud.com";
export const SUPPORT_WHATSAPP = "+91-9288236779";
export const SUPPORT_WHATSAPP_URL = "https://wa.me/919288236779";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Why Us", to: "/why-us" },
  { label: "Domains", to: "/domains" },
  { label: "Careers", to: "/careers" },
  { label: "Internship", to: "/internship" },
  { label: "Contact", to: "/contact" },
] as const;

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 font-display font-bold text-lg">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-cta shadow-glow">
        <Sparkles className="h-5 w-5 text-navy-deep" strokeWidth={2.5} />
      </span>
      <span className={dark ? "text-white" : "text-navy-deep"}>
        Talent<span className="text-gradient">flow</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="glass-light rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between shadow-sm">
          <Logo />
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-emerald" }}
                inactiveProps={{ className: "text-navy/80 hover:text-emerald" }}
                className="text-sm font-medium transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-cta px-4 py-2.5 text-sm font-semibold text-navy-deep shadow-glow hover:opacity-90 transition"
            >
              Start Your Project <ArrowRight className="h-4 w-4" />
            </Link>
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
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-navy-deep hover:bg-emerald/10"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cta px-4 py-2.5 text-sm font-semibold text-navy-deep"
              >
                Start Your Project
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Logo dark />
            <p className="mt-4 text-sm max-w-sm leading-relaxed">
              Talentflow is an IT services and technology company headquartered in Hyderabad —
              building software, cloud and data platforms, and training the next generation of
              engineers through our structured internship programs.
            </p>
            <address className="mt-5 not-italic text-sm leading-relaxed text-white/60">
              {COMPANY_ADDRESS}
            </address>
          </div>
          <div>
            <div className="text-white font-semibold text-sm">Quick Links</div>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-emerald transition-colors">
                    {l.label}
                  </Link>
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
            <div className="mt-6 text-sm">Gachibowli, Hyderabad — India</div>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-2 block text-sm hover:text-emerald">
              {SUPPORT_EMAIL}
            </a>
            <a href={SUPPORT_WHATSAPP_URL} className="mt-1 block text-sm hover:text-emerald">
              {SUPPORT_WHATSAPP}
            </a>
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

function SocialLink({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <a
      href="#"
      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 hover:bg-emerald hover:text-navy-deep transition-colors"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center,
  light,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-2xl`}>
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald">{eyebrow}</div>
      <h2
        className={`mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold ${
          light ? "text-white" : "text-navy-deep"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/70" : "text-muted-foreground"}`}>
          {sub}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  sub?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-hero pt-36 pb-20 sm:pt-44 sm:pb-28">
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
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-white/90">
          {eyebrow}
        </span>
        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05]">
          {title}
        </h1>
        {sub && (
          <p className="mt-5 text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">{sub}</p>
        )}
      </div>
    </section>
  );
}

export const APPLY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSek8RkeSJAgbtevx76cAeVw_U4hNkIsmO42wSIxIMhBdoQesQ/viewform?usp=header";

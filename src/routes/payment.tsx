import { createFileRoute } from "@tanstack/react-router";
import {
  QrCode,
  ShieldCheck,
  BadgeCheck,
  Clock,
  Mail,
  MessageCircle,
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  Video,
  FileText,
} from "lucide-react";
import {
  SiteShell,
  PageHero,
  SectionHeading,
  SUPPORT_EMAIL,
  SUPPORT_WHATSAPP,
  SUPPORT_WHATSAPP_URL,
} from "@/components/site/shared";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [
      { title: "Complete Your Internship Enrollment — Skillzenloop" },
      {
        name: "description",
        content:
          "Secure your seat in the Skillzenloop internship program. Pay the one-time enrollment fee via UPI, share your payment screenshot, and receive confirmation within 24 hours.",
      },
      { property: "og:title", content: "Complete Your Internship Enrollment — Skillzenloop" },
      {
        property: "og:description",
        content:
          "Pay your one-time internship enrollment fee via UPI and confirm your participation with Skillzenloop.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Payment,
});

const badges = [
  { icon: ShieldCheck, label: "Secure UPI" },
  { icon: BadgeCheck, label: "Verified Process" },
  { icon: Clock, label: "Verified in < 24h" },
];

const shareDetails = [
  "Payment Screenshot",
  "Full Name",
  "Email ID",
  "Contact Number",
  "Internship Position Applied For",
  "Cohort Date",
  "Batch Code (mentioned in welcome letter)",
];

const afterVerification = [
  {
    icon: CheckCircle2,
    title: "Internship Confirmation",
    desc: "You will receive an official confirmation email of your enrollment.",
  },
  {
    icon: KeyRound,
    title: "Login Credentials",
    desc: "Access to your candidate dashboard.",
  },
  {
    icon: Video,
    title: "Training Session Link",
    desc: "Joining link for live training sessions.",
  },
];

function Payment() {
  return (
    <SiteShell>
      <PageHero
        eyebrow={
          <>
            <ShieldCheck className="h-3.5 w-3.5 text-emerald" /> Enrollment Payment
          </>
        }
        title={
          <>
            Complete Your <span className="text-gradient">Internship Enrollment</span>
          </>
        }
        sub="Confirm your participation — secure your place in the internship program by paying the one-time Internship Enrollment Fee mentioned in your Offer Letter."
      />

      {/* Payment card */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Confirm Your Participation"
              title="A one-time enrollment fee secures your seat."
              sub="To secure your place in the internship program, kindly complete your enrollment by paying the one-time Internship Enrollment Fee mentioned in your Offer Letter. Please verify the amount in your Offer Letter before making the payment."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {badges.map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-navy-deep"
                >
                  <b.icon className="h-4 w-4 text-emerald" />
                  {b.label}
                </span>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-emerald/30 bg-emerald/5 p-5">
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 h-5 w-5 shrink-0 text-emerald" />
                <p className="text-sm leading-relaxed text-navy-deep/80">
                  <strong className="text-navy-deep">Note:</strong> If you pay via any UPI app, the
                  payment receiver may appear as either our company name or an authorized person's
                  name. Both are valid.
                </p>
              </div>
            </div>
          </div>

          {/* QR */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl bg-navy-deep p-8 sm:p-12 text-center shadow-elegant">
              <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald/25 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-glow/20 blur-3xl" />
              <div className="relative">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                  Pay via UPI
                </div>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white">Scan to Pay</h2>
                <p className="mt-2 text-sm text-white/60">
                  Works with GPay, PhonePe, Paytm, BHIM &amp; all UPI apps
                </p>

                <div className="mt-8 flex justify-center">
                  <div className="rounded-3xl bg-white p-4 shadow-glow">
                    <div className="flex h-60 w-60 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-navy-deep/20 bg-secondary/40 text-center sm:h-72 sm:w-72">
                      <QrCode className="h-14 w-14 text-navy-deep/40" />
                      <div className="mt-3 px-6 text-xs font-medium text-navy-deep/60">
                        Internship Enrollment Payment QR Code
                      </div>
                      <div className="mt-1 text-[11px] text-navy-deep/40">
                        QR code placeholder — upload your UPI QR here
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-sm text-white/70">
                  Refer to your Offer Letter for the exact amount
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important notice */}
      <section className="py-16 bg-secondary/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-card p-7 sm:p-10 shadow-elegant">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cta text-navy-deep">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-navy-deep">
                Important Notice — Enrollment Confirmation
              </h2>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                <strong className="text-navy-deep">Confirm Your Participation:</strong> To secure
                your place in the program, please complete the enrolment process by paying the
                internship enrollment fee as specified in your Welcome Letter.
              </p>
              <p>
                After completion of your enrollment process, please share the required details as
                mentioned and send your payment screenshot to our support team at{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-emerald">
                  {SUPPORT_EMAIL}
                </a>{" "}
                or on WhatsApp (
                <a href={SUPPORT_WHATSAPP_URL} className="font-semibold text-emerald">
                  {SUPPORT_WHATSAPP}
                </a>
                ). If you have any queries, feel free to write to us at {SUPPORT_EMAIL}.
              </p>
              <p className="rounded-xl bg-emerald/5 p-4 text-navy-deep">
                Sending these details via Email <strong>and</strong> via WhatsApp is mandatory. Once
                we receive your details, we will proceed with sending your confirmation email, login
                credentials, and the WhatsApp number of your dedicated mentor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* After payment */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow="After Completing the Payment"
            title="Share your details with our support team."
            sub="After completion of your enrollment process, please share the required details as mentioned and send your payment screenshot to our support team."
          />

          <div className="mt-12 grid lg:grid-cols-2 gap-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="rounded-2xl border border-border bg-card p-6 transition hover:border-emerald/50"
              >
                <Mail className="h-5 w-5 text-emerald" />
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Email
                </div>
                <div className="mt-1 text-sm font-semibold text-navy-deep break-all">
                  {SUPPORT_EMAIL}
                </div>
              </a>
              <a
                href={SUPPORT_WHATSAPP_URL}
                className="rounded-2xl border border-border bg-card p-6 transition hover:border-emerald/50"
              >
                <MessageCircle className="h-5 w-5 text-emerald" />
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  WhatsApp
                </div>
                <div className="mt-1 text-sm font-semibold text-navy-deep">{SUPPORT_WHATSAPP}</div>
              </a>
              <div className="sm:col-span-2 rounded-2xl bg-navy-deep p-6 text-white/75">
                <p className="text-sm leading-relaxed">
                  Sending these details is mandatory. Once we receive and verify your submission, we
                  will proceed with your enrollment process.
                </p>
                <div className="mt-5 text-sm font-semibold text-white">
                  Need assistance with access or payment?
                </div>
                <p className="mt-1.5 text-sm leading-relaxed">
                  Our onboarding support team is available on WhatsApp to help you with payment
                  queries and enrollment steps.
                </p>
                <a
                  href={SUPPORT_WHATSAPP_URL}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-3 text-sm font-semibold text-navy-deep shadow-glow"
                >
                  <MessageCircle className="h-4 w-4" /> Chat with Onboarding Support
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-7 sm:p-8">
              <h3 className="text-lg font-semibold text-navy-deep">
                Please share the following details
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Send these to our email or WhatsApp listed above.
              </p>
              <ul className="mt-6 space-y-3">
                {shareDetails.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald" />
                    <span className="text-sm font-medium text-navy-deep">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* After verification */}
      <section className="py-20 sm:py-24 bg-navy-deep">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            light
            eyebrow="After Verification"
            title="What you will receive."
            sub="These details will be sent to your registered email after successful payment verification."
          />
          <div className="mt-12 grid sm:grid-cols-3 gap-5">
            {afterVerification.map((a) => (
              <div key={a.title} className="glass rounded-2xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cta text-navy-deep">
                  <a.icon className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{a.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <div className="text-sm font-semibold text-emerald">Important Note</div>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              The confirmation email will be shared within one hour, while the login credentials
              will be delivered by End of Day (till 10:00 PM today). Please ensure that all
              information provided is accurate and that your payment screenshot is clearly visible
              to avoid any delay in processing your enrollment.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { SiteShell, PageHero, APPLY_URL } from "@/components/site/shared";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Jobs — Skillzenloop" },
      {
        name: "description",
        content: "Explore career opportunities at Skillzenloop and apply through our online application form.",
      },
      { property: "og:title", content: "Jobs at Skillzenloop" },
      {
        property: "og:description",
        content: "Explore opportunities and build your career with Skillzenloop.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Jobs,
});

function Jobs() {
  return (
    <SiteShell>
      <PageHero
        eyebrow={
          <>
            <Briefcase className="h-3.5 w-3.5 text-emerald" /> Jobs
          </>
        }
        title="Explore opportunities and build your career."
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-navy-deep p-8 sm:p-14 text-center shadow-elegant">
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Ready to take the next step?
              </h2>
              <p className="mt-4 text-white/70">
                Submit your application through our online application form.
              </p>
              <div className="mt-8 flex justify-center">
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-base font-semibold text-navy-deep shadow-glow hover:scale-[1.02] transition-transform"
                >
                  Click Here to Apply <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

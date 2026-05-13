import { JobList } from "@/components/careers/job-list";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";
import { jobs } from "@/data/jobs";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070706] text-[#f4ead8]">
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-[#070706]">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,7,6,0.98),rgba(7,7,6,0.84),rgba(7,7,6,0.48)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#070706] via-[#070706]/85 to-transparent"
          />
          <Container className="grid min-h-[calc(100svh-4rem)] items-end py-14 sm:min-h-[calc(100vh-5rem)] sm:py-20">
            <div className="max-w-4xl pb-10 sm:pb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#d8b46a] sm:text-sm">
                Careers at Clan Investment
              </p>
              <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight text-[#fff7ea] sm:text-6xl lg:text-7xl">
                Steward ambition. Build enduring value.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-stone-300 sm:text-lg">
                Join the team behind a disciplined investment platform where
                sharp judgment, trust, and long-term thinking shape every move.
              </p>
            </div>
          </Container>
        </section>

        <section
          id="open-roles"
          className="relative isolate overflow-hidden border-t border-white/10 bg-[linear-gradient(180deg,#070706_0%,#0d0c09_52%,#070706_100%)] py-16 sm:py-24"
        >
          <Container>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d8b46a] sm:text-sm">
                  Open Roles
                </p>
                <h2 className="mt-4 text-3xl font-semibold text-[#fff7ea] sm:text-5xl">
                  Find your next mandate.
                </h2>
                <p className="mt-5 text-base leading-7 text-stone-300">
                  Explore opportunities across investment, portfolio operations,
                  and finance. Each role is designed for people who like
                  ownership, precision, and work that compounds.
                </p>
              </div>
              <div className="hidden lg:block" aria-hidden="true" />
            </div>
            <JobList initialJobs={jobs} />
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

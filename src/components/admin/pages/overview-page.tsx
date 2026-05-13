"use client";

import { sampleApplications } from "@/data/admin/applications";
import { MetricCard, PageHeader, Panel, StatusBadge } from "@/components/admin/admin-ui";
import { useAdminRoles } from "@/components/admin/use-admin-roles";

export function OverviewPage() {
  const { roles } = useAdminRoles();
  const newApplications = sampleApplications.filter(
    (application) => application.status === "New",
  ).length;
  const shortlistPipeline = sampleApplications.filter(
    (application) =>
      application.status === "Shortlisted" || application.status === "Interview",
  ).length;

  const applicationsByRole = roles.map((role) => ({
    role,
    count: sampleApplications.filter((application) => application.jobId === role.id)
      .length,
  }));

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Overview"
        title="HR Admin Dashboard"
        description="A system-wide snapshot of roles, applications, review load, and hiring movement."
      />

      <section className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Open roles" value={roles.length.toString()} />
        <MetricCard label="Applications" value={sampleApplications.length.toString()} />
        <MetricCard label="New reviews" value={newApplications.toString()} />
        <MetricCard label="Shortlist pipeline" value={shortlistPipeline.toString()} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel
          eyebrow="Role analytics"
          title="Applications by role"
          description="A quick view of where candidate interest is concentrated."
        >
          <div className="grid gap-3">
            {applicationsByRole.map(({ role, count }) => (
              <div
                key={role.id}
                className="rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#fff7ea]">
                      {role.title}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-stone-500">
                      {role.department}
                    </p>
                  </div>
                  <p className="text-2xl font-semibold text-[#d8b46a]">{count}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          eyebrow="Recent activity"
          title="Latest applications"
          description="Newest candidate profiles waiting for HR review."
        >
          <div className="grid gap-3">
            {sampleApplications.slice(0, 3).map((application) => (
              <div
                key={application.id}
                className="rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#fff7ea]">
                      {application.fullName}
                    </p>
                    <p className="mt-1 text-sm text-stone-400">
                      {application.jobTitle}
                    </p>
                  </div>
                  <StatusBadge status={application.status} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>
    </div>
  );
}

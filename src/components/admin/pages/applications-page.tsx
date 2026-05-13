"use client";

import { useMemo, useState } from "react";
import { sampleApplications } from "@/data/admin/applications";
import { InfoRow, PageHeader, Panel, StatusBadge } from "@/components/admin/admin-ui";
import {
  applicationStatuses,
  type AdminApplication,
  type ApplicationStatus,
} from "@/types/careers";

export function ApplicationsPage() {
  const [applications, setApplications] =
    useState<AdminApplication[]>(sampleApplications);
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus | "All">(
    "All",
  );
  const [selectedApplicationId, setSelectedApplicationId] = useState(
    sampleApplications[0]?.id ?? "",
  );

  const filteredApplications = useMemo(() => {
    if (selectedStatus === "All") {
      return applications;
    }

    return applications.filter((application) => application.status === selectedStatus);
  }, [applications, selectedStatus]);

  const selectedApplication =
    applications.find((application) => application.id === selectedApplicationId) ??
    applications[0];

  function updateApplicationStatus(
    applicationId: string,
    status: ApplicationStatus,
  ) {
    setApplications((current) =>
      current.map((application) =>
        application.id === applicationId ? { ...application, status } : application,
      ),
    );
  }

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Applications"
        title="Candidate Review"
        description="Filter, inspect, and move candidates through the hiring pipeline."
      />

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel
          eyebrow="Queue"
          title="Application data"
          description="Select an applicant to review their profile and status."
        >
          <div className="flex flex-wrap gap-2">
            {(["All", ...applicationStatuses] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`h-9 rounded-lg border px-3 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09] ${
                  selectedStatus === status
                    ? "border-[#d8b46a] bg-[#d8b46a] text-[#090806]"
                    : "border-white/10 text-stone-300 hover:border-[#d8b46a] hover:text-[#d8b46a]"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
            <div className="grid bg-white/[0.04] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 md:grid-cols-[1fr_1fr_130px]">
              <span>Candidate</span>
              <span className="hidden md:block">Role</span>
              <span className="hidden md:block">Status</span>
            </div>
            <div className="divide-y divide-white/10">
              {filteredApplications.map((application) => (
                <button
                  key={application.id}
                  type="button"
                  onClick={() => setSelectedApplicationId(application.id)}
                  className={`grid w-full gap-2 px-4 py-4 text-left outline-none transition hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d8b46a] md:grid-cols-[1fr_1fr_130px] ${
                    selectedApplication?.id === application.id
                      ? "bg-[#d8b46a]/10"
                      : ""
                  }`}
                >
                  <span>
                    <span className="block text-sm font-semibold text-[#fff7ea]">
                      {application.fullName}
                    </span>
                    <span className="mt-1 block text-xs text-stone-500">
                      {application.email}
                    </span>
                  </span>
                  <span className="text-sm text-stone-300">{application.jobTitle}</span>
                  <span>
                    <StatusBadge status={application.status} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Panel>

        <Panel
          eyebrow="Profile"
          title="Application details"
          description="Review candidate context before moving them forward."
        >
          {selectedApplication ? (
            <div className="space-y-5">
              <div>
                <h3 className="text-2xl font-semibold text-[#fff7ea]">
                  {selectedApplication.fullName}
                </h3>
                <p className="mt-2 text-sm text-stone-400">
                  {selectedApplication.jobTitle}
                </p>
              </div>

              <div className="grid gap-3 text-sm text-stone-300">
                <InfoRow label="Email" value={selectedApplication.email} />
                <InfoRow label="Phone" value={selectedApplication.phone} />
                <InfoRow
                  label="LinkedIn"
                  value={selectedApplication.linkedInUrl ?? "Not provided"}
                />
                <InfoRow
                  label="Portfolio"
                  value={selectedApplication.portfolioUrl ?? "Not provided"}
                />
                <InfoRow
                  label="CV"
                  value={selectedApplication.cvFileName ?? "Not uploaded"}
                />
              </div>

              {selectedApplication.coverLetter ? (
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d8b46a]">
                    Cover letter
                  </p>
                  <p className="mt-3 text-sm leading-6 text-stone-300">
                    {selectedApplication.coverLetter}
                  </p>
                </div>
              ) : null}

              <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
                Pipeline status
                <select
                  value={selectedApplication.status}
                  onChange={(event) =>
                    updateApplicationStatus(
                      selectedApplication.id,
                      event.target.value as ApplicationStatus,
                    )
                  }
                  className="h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
                >
                  {applicationStatuses.map((status) => (
                    <option key={status} value={status} className="bg-[#0d0c09]">
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ) : (
            <p className="text-sm text-stone-400">No applications found.</p>
          )}
        </Panel>
      </section>
    </div>
  );
}

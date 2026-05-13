"use client";

import { useEffect, useState } from "react";
import { JobCard } from "@/components/careers/job-card";
import { mergeRoles, readArchivedRoleIds, readLocalRoles } from "@/lib/local-roles";
import type { Job } from "@/types/careers";

type JobListProps = {
  initialJobs: Job[];
};

export function JobList({ initialJobs }: JobListProps) {
  const [jobs, setJobs] = useState(initialJobs);

  useEffect(() => {
    function syncLocalRoles() {
      setJobs(mergeRoles(initialJobs, readLocalRoles(), readArchivedRoleIds()));
    }

    syncLocalRoles();
    window.addEventListener("storage", syncLocalRoles);

    return () => window.removeEventListener("storage", syncLocalRoles);
  }, [initialJobs]);

  return (
    <>
      <p className="w-fit rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-stone-300 shadow-lg shadow-black/20">
        {jobs.length} open positions
      </p>
      <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </>
  );
}

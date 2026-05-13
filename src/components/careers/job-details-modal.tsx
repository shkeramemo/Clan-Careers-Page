"use client";

import { JobDetailList } from "@/components/careers/job-detail-list";
import { ModalShell } from "@/components/ui/modal-shell";
import type { Job } from "@/types/careers";

type JobDetailsModalProps = {
  job: Job;
  titleId: string;
  descriptionId: string;
  onApply: () => void;
  onClose: () => void;
};

export function JobDetailsModal({
  job,
  titleId,
  descriptionId,
  onApply,
  onClose,
}: JobDetailsModalProps) {
  return (
    <ModalShell
      labelledBy={titleId}
      describedBy={descriptionId}
      maxWidthClassName="max-w-2xl"
      onClose={onClose}
    >
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#d8b46a]">
            {job.department}
          </p>
          <h2
            id={titleId}
            className="mt-2 text-2xl font-semibold leading-tight text-[#fff7ea] sm:text-3xl"
          >
            {job.title}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium text-stone-300">
              {job.location}
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium text-stone-300">
              {job.type}
            </span>
          </div>
        </div>
        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-xl leading-none text-stone-300 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
          aria-label="Close job details"
          onClick={onClose}
        >
          x
        </button>
      </div>

      <div className="mt-5 space-y-5">
        <section>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d8b46a]">
            Role overview
          </h3>
          <p id={descriptionId} className="mt-3 text-sm leading-6 text-stone-300">
            {job.fullDescription}
          </p>
        </section>

        <JobDetailList title="Responsibilities" items={job.responsibilities} />
        <JobDetailList title="Requirements" items={job.requirements} />
        <JobDetailList title="Benefits" items={job.benefits} />
      </div>

      <div className="mt-6 border-t border-white/10 pt-5">
        <button
          type="button"
          className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#d8b46a] px-5 text-sm font-semibold text-[#090806] outline-none transition duration-200 hover:bg-[#f0d99d] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09] sm:w-auto"
          onClick={onApply}
        >
          Apply
        </button>
      </div>
    </ModalShell>
  );
}

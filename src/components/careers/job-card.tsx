"use client";

import { useEffect, useId, useState } from "react";
import { ApplicationFormModal } from "@/components/careers/application-form-modal";
import { JobDetailsModal } from "@/components/careers/job-details-modal";
import type { Job } from "@/types/careers";

type ActiveModal = "details" | "application" | null;

type JobCardProps = {
  job: Job;
};

export function JobCard({ job }: JobCardProps) {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const titleId = useId();
  const descriptionId = useId();
  const applicationTitleId = useId();
  const applicationDescriptionId = useId();

  useEffect(() => {
    if (!activeModal) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveModal(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeModal]);

  return (
    <>
      <article className="group flex min-h-[310px] flex-col rounded-2xl border border-white/10 bg-white/[0.045] p-5 shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#d8b46a]/70 hover:bg-white/[0.075] hover:shadow-[#d8b46a]/10 sm:min-h-[330px] sm:p-6">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#d8b46a]">
              {job.department}
            </p>
            <h3 className="mt-3 text-xl font-semibold leading-tight text-[#fff7ea] sm:text-2xl">
              {job.title}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="w-fit rounded-lg border border-white/10 bg-black/30 px-3 py-1 text-sm font-medium text-stone-300">
              {job.location}
            </span>
            <span className="w-fit rounded-lg border border-white/10 bg-black/30 px-3 py-1 text-sm font-medium text-stone-300">
              {job.type}
            </span>
          </div>
        </div>
        <p className="mt-5 flex-1 text-sm leading-6 text-stone-300">
          {job.shortDescription}
        </p>
        <div className="mt-6 border-t border-white/10 pt-5">
          <button
            type="button"
            className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-[#d8b46a]/70 px-4 text-sm font-semibold text-[#f4ead8] outline-none transition duration-200 group-hover:bg-[#d8b46a] group-hover:text-[#090806] hover:bg-[#f0d99d] hover:text-[#090806] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070706]"
            aria-label={`More about ${job.title}`}
            onClick={() => setActiveModal("details")}
          >
            More
          </button>
        </div>
      </article>

      {activeModal === "details" ? (
        <JobDetailsModal
          job={job}
          titleId={titleId}
          descriptionId={descriptionId}
          onApply={() => setActiveModal("application")}
          onClose={() => setActiveModal(null)}
        />
      ) : null}

      {activeModal === "application" ? (
        <ApplicationFormModal
          job={job}
          titleId={applicationTitleId}
          descriptionId={applicationDescriptionId}
          onClose={() => setActiveModal(null)}
        />
      ) : null}
    </>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { RequiredMark } from "@/components/careers/required-mark";
import { ModalShell } from "@/components/ui/modal-shell";
import type {
  ApplicationFormStatus,
  ApplicationSubmissionPayload,
  ApplicationFormValues,
  Job,
} from "@/types/careers";

type ApplicationFormModalProps = {
  job: Job;
  titleId: string;
  descriptionId: string;
  onClose: () => void;
};

function createInitialFormValues(job: Job): ApplicationFormValues {
  return {
    jobId: job.id,
    jobTitle: job.title,
    fullName: "",
    email: "",
    phone: "",
    linkedInUrl: "",
    portfolioUrl: "",
    coverLetter: "",
    cvFile: null,
  };
}

export function ApplicationFormModal({
  job,
  titleId,
  descriptionId,
  onClose,
}: ApplicationFormModalProps) {
  const [formValues, setFormValues] = useState<ApplicationFormValues>(() =>
    createInitialFormValues(job),
  );
  const [status, setStatus] = useState<ApplicationFormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function updateField(
    field: keyof Omit<ApplicationFormValues, "jobId" | "jobTitle" | "cvFile">,
    value: string,
  ) {
    setFormValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setErrorMessage("");

    const payload: ApplicationSubmissionPayload = {
      jobId: formValues.jobId,
      jobTitle: formValues.jobTitle,
      fullName: formValues.fullName,
      email: formValues.email,
      phone: formValues.phone,
      linkedInUrl: formValues.linkedInUrl,
      portfolioUrl: formValues.portfolioUrl,
      coverLetter: formValues.coverLetter,
      cvFileName: formValues.cvFile?.name ?? null,
    };

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;

        throw new Error(result?.error ?? "Unable to submit application.");
      }

      // TODO: Upload `formValues.cvFile` to Supabase Storage or another
      // storage provider after creating the application record.
      form.reset();
      setFormValues(createInitialFormValues(job));
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit application.",
      );
    }
  }

  return (
    <ModalShell
      labelledBy={titleId}
      describedBy={descriptionId}
      maxWidthClassName="max-w-2xl"
      onClose={onClose}
    >
      <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#d8b46a]">
            Application
          </p>
          <h2
            id={titleId}
            className="mt-3 text-3xl font-semibold leading-tight text-[#fff7ea]"
          >
            Apply for {job.title}
          </h2>
          <p id={descriptionId} className="mt-3 text-sm leading-6 text-stone-300">
            The selected job is already attached to this application.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-xl leading-none text-stone-300 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
          aria-label="Close application form"
          onClick={onClose}
        >
          x
        </button>
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="mt-6 rounded-xl border border-[#d8b46a]/40 bg-[#d8b46a]/10 px-4 py-3 text-sm leading-6 text-[#fff7ea]"
        >
          Application submitted successfully. Our team will review your profile
          and contact you if shortlisted.
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-100"
        >
          {errorMessage}
        </div>
      ) : null}

      <form className="mt-6 grid gap-5" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
          Job title
          <input
            type="text"
            name="jobTitle"
            value={formValues.jobTitle}
            readOnly
            className="h-11 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-stone-300 outline-none"
          />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
            <span>
              Full name <RequiredMark />
            </span>
            <input
              type="text"
              name="fullName"
              required
              autoComplete="name"
              value={formValues.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              className="h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
            <span>
              Email <RequiredMark />
            </span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              value={formValues.email}
              onChange={(event) => updateField("email", event.target.value)}
              className="h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
            />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
            <span>
              Phone number <RequiredMark />
            </span>
            <input
              type="tel"
              name="phone"
              required
              autoComplete="tel"
              value={formValues.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              className="h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
            LinkedIn URL
            <input
              type="url"
              name="linkedInUrl"
              placeholder="https://www.linkedin.com/in/..."
              value={formValues.linkedInUrl}
              onChange={(event) => updateField("linkedInUrl", event.target.value)}
              className="h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
          Portfolio URL
          <input
            type="url"
            name="portfolioUrl"
            placeholder="https://"
            value={formValues.portfolioUrl}
            onChange={(event) => updateField("portfolioUrl", event.target.value)}
            className="h-11 rounded-lg border border-white/10 bg-black/25 px-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
          Cover letter
          <textarea
            name="coverLetter"
            rows={5}
            placeholder="Share a brief note about your experience and interest in this role."
            value={formValues.coverLetter}
            onChange={(event) => updateField("coverLetter", event.target.value)}
            className="resize-none rounded-lg border border-white/10 bg-black/25 px-3 py-3 text-sm text-[#fff7ea] outline-none transition focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-[#fff7ea]">
          <span>
            CV upload <RequiredMark />
          </span>
          <input
            type="file"
            name="cv"
            required
            accept=".pdf,.doc,.docx"
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              setFormValues((current) => ({ ...current, cvFile: file }));
              // TODO: Upload this file to Supabase Storage or another provider
              // when backend storage is introduced.
            }}
            className="block w-full rounded-lg border border-dashed border-[#d8b46a]/40 bg-black/25 px-3 py-3 text-sm text-stone-300 outline-none transition file:mr-4 file:rounded-lg file:border-0 file:bg-[#d8b46a] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#090806] hover:border-[#d8b46a] focus:border-[#d8b46a] focus:ring-2 focus:ring-[#d8b46a]/30"
          />
          <span className="text-xs font-normal text-stone-500">
            Accepted formats: PDF, DOC, or DOCX.
          </span>
          {formValues.cvFile ? (
            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-normal text-stone-300">
              Selected file:{" "}
              <span className="font-medium text-[#fff7ea]">
                {formValues.cvFile.name}
              </span>
            </span>
          ) : null}
        </label>

        <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 px-5 text-sm font-semibold text-stone-300 outline-none transition hover:border-[#d8b46a] hover:text-[#d8b46a] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-[#d8b46a] px-5 text-sm font-semibold text-[#090806] outline-none transition hover:bg-[#f0d99d] focus-visible:ring-2 focus-visible:ring-[#d8b46a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0c09]"
          >
            {status === "submitting" ? "Submitting..." : "Submit application"}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

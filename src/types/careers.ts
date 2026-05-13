export const jobTypes = ["Full-time", "Part-time", "Contract"] as const;

export type JobType = (typeof jobTypes)[number];

export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: JobType;
  shortDescription: string;
  fullDescription: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
};

export type ApplicationFormValues = {
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  linkedInUrl: string;
  portfolioUrl: string;
  coverLetter: string;
  cvFile: File | null;
};

export type ApplicationSubmissionPayload = {
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  linkedInUrl: string;
  portfolioUrl: string;
  coverLetter: string;
  cvFileName: string | null;
};

export type ApplicationFormStatus = "idle" | "submitting" | "success" | "error";

export const applicationStatuses = [
  "New",
  "Reviewing",
  "Shortlisted",
  "Interview",
  "Rejected",
] as const;

export type ApplicationStatus = (typeof applicationStatuses)[number];

export type AdminApplication = {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  linkedInUrl: string | null;
  portfolioUrl: string | null;
  coverLetter: string | null;
  cvFileName: string | null;
  status: ApplicationStatus;
  submittedAt: string;
};

export type AdminRoleDraft = Pick<
  Job,
  | "title"
  | "department"
  | "location"
  | "type"
  | "shortDescription"
  | "fullDescription"
> & {
  responsibilitiesText: string;
  requirementsText: string;
  benefitsText: string;
};

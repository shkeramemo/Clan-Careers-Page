import type { AdminApplication } from "@/types/careers";

export const sampleApplications: AdminApplication[] = [
  {
    id: "app-001",
    jobId: "investment-analyst",
    jobTitle: "Investment Analyst",
    fullName: "Maya Haddad",
    email: "maya.haddad@example.com",
    phone: "+971501112233",
    linkedInUrl: "https://www.linkedin.com/in/maya-haddad",
    portfolioUrl: null,
    coverLetter:
      "I have investment banking experience across MENA transactions and would like to contribute to Clan Investment's long-term platform.",
    cvFileName: "maya-haddad-cv.pdf",
    status: "New",
    submittedAt: "2026-05-02T10:30:00.000Z",
  },
  {
    id: "app-002",
    jobId: "portfolio-operations-manager",
    jobTitle: "Portfolio Operations Manager",
    fullName: "Omar Khalil",
    email: "omar.khalil@example.com",
    phone: "+971502223344",
    linkedInUrl: "https://www.linkedin.com/in/omar-khalil",
    portfolioUrl: "https://omar-khalil.example.com",
    coverLetter:
      "My background combines operating model design, KPI reporting, and founder support across growth-stage businesses.",
    cvFileName: "omar-khalil-profile.docx",
    status: "Shortlisted",
    submittedAt: "2026-05-01T14:15:00.000Z",
  },
  {
    id: "app-003",
    jobId: "finance-controller",
    jobTitle: "Finance Controller",
    fullName: "Sara Mehta",
    email: "sara.mehta@example.com",
    phone: "+971503334455",
    linkedInUrl: null,
    portfolioUrl: null,
    coverLetter:
      "I am ACCA qualified and have led controls, audit coordination, and management reporting in investment-led businesses.",
    cvFileName: "sara-mehta-cv.pdf",
    status: "Reviewing",
    submittedAt: "2026-04-29T08:45:00.000Z",
  },
];

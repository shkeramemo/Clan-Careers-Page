import type { Metadata } from "next";
import { ApplicationsPage } from "@/components/admin/pages/applications-page";

export const metadata: Metadata = {
  title: "Applications",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminApplicationsPage() {
  return <ApplicationsPage />;
}

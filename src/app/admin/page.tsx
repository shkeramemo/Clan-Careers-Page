import type { Metadata } from "next";
import { OverviewPage } from "@/components/admin/pages/overview-page";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <OverviewPage />;
}

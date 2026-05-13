import type { Metadata } from "next";
import { NextStepsPage } from "@/components/admin/pages/next-steps-page";

export const metadata: Metadata = {
  title: "Next Steps",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminNextStepsPage() {
  return <NextStepsPage />;
}

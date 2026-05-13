import type { Metadata } from "next";
import { ManageRolesPage } from "@/components/admin/pages/manage-roles-page";

export const metadata: Metadata = {
  title: "Manage Roles",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminManageRolesPage() {
  return <ManageRolesPage />;
}

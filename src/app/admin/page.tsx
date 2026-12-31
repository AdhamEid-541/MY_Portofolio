import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/AdminApp";
import { isAuthenticated, isAuthConfigured } from "@/lib/auth";
import { getDatabaseBackend } from "@/lib/db";
import { getUploadBackend } from "@/lib/blob";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAuthenticated();

  return (
    <AdminApp
      initialAuthenticated={authenticated}
      initialAuthConfigured={isAuthConfigured()}
      initialDatabaseBackend={getDatabaseBackend()}
      initialUploadBackend={getUploadBackend()}
    />
  );
}

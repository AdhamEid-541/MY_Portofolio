import { NextResponse } from "next/server";
import { isAuthenticated, isAuthConfigured } from "@/lib/auth";
import { getDatabaseBackend } from "@/lib/db";
import { getUploadBackend } from "@/lib/blob";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isAuthenticated();
  return NextResponse.json({
    authenticated,
    authConfigured: isAuthConfigured(),
    databaseBackend: getDatabaseBackend(),
    uploadBackend: getUploadBackend(),
  });
}

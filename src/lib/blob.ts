import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { put } from "@vercel/blob";

/**
 * Dual-mode File Upload Storage:
 * 1. Production (Vercel): Uploads directly to Vercel Blob when
 *    BLOB_READ_WRITE_TOKEN is set.
 * 2. Local Development: Saves files under `.data/uploads/` and serves them
 *    via `/api/uploads/[filename]` so uploads work identically in both
 *    `next dev` and `next start`.
 */

export type UploadBackend = "vercel-blob" | "local-disk" | "unconfigured";

export const LOCAL_UPLOAD_DIR = path.join(process.cwd(), ".data", "uploads");

export function getUploadBackend(): UploadBackend {
  if (process.env.BLOB_READ_WRITE_TOKEN) return "vercel-blob";
  if (process.env.VERCEL === "1") return "unconfigured";
  return "local-disk";
}

function sanitizeExtension(filename: string, mimeType: string): string {
  const mimeMap: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "application/pdf": ".pdf",
    "video/mp4": ".mp4",
    "video/webm": ".webm",
  };
  if (mimeMap[mimeType]) return mimeMap[mimeType];
  const ext = path.extname(filename).toLowerCase();
  if ([".jpg", ".jpeg", ".png", ".webp", ".gif", ".pdf", ".mp4", ".webm"].includes(ext)) {
    return ext === ".jpeg" ? ".jpg" : ext;
  }
  return ".bin";
}

export async function saveUploadedFile(file: File, folder: "images" | "pdfs" | "videos"): Promise<string> {
  const backend = getUploadBackend();

  if (backend === "unconfigured") {
    throw new Error(
      "File storage is not connected. Add Vercel Blob in Vercel Storage (sets BLOB_READ_WRITE_TOKEN), or paste an external URL instead."
    );
  }

  const ext = sanitizeExtension(file.name, file.type);
  const safeBase = path
    .basename(file.name, path.extname(file.name))
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48) || "asset";

  const uniqueName = `${safeBase}-${crypto.randomBytes(6).toString("hex")}${ext}`;

  if (backend === "vercel-blob") {
    const blob = await put(`portfolio/${folder}/${uniqueName}`, file, {
      access: "public",
      addRandomSuffix: false,
      contentType: file.type || undefined,
    });
    return blob.url;
  }

  // Local disk fallback for dev/preview
  await fs.mkdir(LOCAL_UPLOAD_DIR, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  const outPath = path.join(LOCAL_UPLOAD_DIR, uniqueName);
  await fs.writeFile(outPath, buffer);
  return `/api/uploads/${uniqueName}`;
}

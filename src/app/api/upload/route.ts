import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { saveUploadedFile } from "@/lib/blob";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES: Record<string, number> = {
  images: 8 * 1024 * 1024, // 8 MB per image
  pdfs: 20 * 1024 * 1024, // 20 MB per PDF
  videos: 40 * 1024 * 1024, // 40 MB per video
};

const ALLOWED_TYPES: Record<string, string[]> = {
  images: ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"],
  pdfs: ["application/pdf"],
  videos: ["video/mp4", "video/webm"],
};

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized. Please log in." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid multipart form data." }, { status: 400 });
  }

  const file = formData.get("file");
  const kindRaw = String(formData.get("kind") || "images");
  const folder: "images" | "pdfs" | "videos" =
    kindRaw === "pdfs" ? "pdfs" : kindRaw === "videos" ? "videos" : "images";

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "Please select a valid file to upload." }, { status: 400 });
  }

  const allowed = ALLOWED_TYPES[folder];
  const extAllowed =
    (folder === "pdfs" && file.name.toLowerCase().endsWith(".pdf")) ||
    (folder === "images" && /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name)) ||
    (folder === "videos" && /\.(mp4|webm)$/i.test(file.name));

  if (!allowed.includes(file.type) && !extAllowed) {
    return NextResponse.json(
      { error: `Unsupported file type for ${folder}.` },
      { status: 400 }
    );
  }

  const maxSize = MAX_BYTES[folder];
  if (file.size > maxSize) {
    return NextResponse.json(
      { error: `File is too large. Maximum size is ${Math.round(maxSize / 1024 / 1024)} MB.` },
      { status: 413 }
    );
  }

  try {
    const url = await saveUploadedFile(file, folder);
    return NextResponse.json({ url, name: file.name, size: file.size });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed.";
    console.error("POST /api/upload error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

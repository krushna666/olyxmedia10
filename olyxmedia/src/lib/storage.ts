import "server-only";
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export type UploadedFile = {
  url: string;
  filename: string;
  mimeType: string;
  size: number;
};

/**
 * Saves an uploaded file. Default implementation writes to public/uploads,
 * which works on a single persistent Node server (e.g. this Hostinger
 * deployment) but NOT on ephemeral-filesystem hosts like Vercel serverless.
 *
 * To swap to Supabase Storage: replace the body of this function with a
 * supabase.storage.from(bucket).upload(...) call and return the public URL.
 * No call sites need to change — every caller only depends on the
 * { url, filename, mimeType, size } return shape.
 */
export async function saveUploadedFile(file: File): Promise<UploadedFile> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const ext = path.extname(file.name) || "";
  const safeName = `${crypto.randomUUID()}${ext}`;

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const filePath = path.join(uploadsDir, safeName);
  await writeFile(filePath, buffer);

  return {
    url: `/uploads/${safeName}`,
    filename: safeName,
    mimeType: file.type,
    size: buffer.length,
  };
}

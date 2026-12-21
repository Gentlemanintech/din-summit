import { readFile } from "node:fs/promises";
import path from "node:path";

/** Files uploaded in the admin when the local content store is in use. */
const TYPES: Record<string, string> = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".pdf": "application/pdf", ".gif": "image/gif" };

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path: parts } = await params;
  const name = path.basename(parts.join("/"));
  const dir = process.env.MEDIA_DIR ?? path.resolve(process.cwd(), "../../.data/media");
  try {
    const file = await readFile(path.join(/*turbopackIgnore: true*/ dir, name));
    const type = TYPES[path.extname(name).toLowerCase()] ?? "application/octet-stream";
    return new Response(file, { headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff", ...(type === "image/svg+xml" ? { "content-security-policy": "script-src 'none'" } : {}) } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}

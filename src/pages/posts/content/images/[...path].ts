import type { APIRoute } from "astro";
import { realpath, readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const imagesDirectory = resolve(process.cwd(), "posts/content/images");

const contentTypes: Record<string, string> = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const imagePath = params.path;
  if (!imagePath || imagePath.includes("\0")) {
    return new Response(null, { status: 404 });
  }

  try {
    const root = await realpath(imagesDirectory);
    const filePath = await realpath(resolve(root, imagePath));
    if (!filePath.startsWith(`${root}${sep}`)) {
      return new Response(null, { status: 404 });
    }

    const image = await readFile(filePath);
    return new Response(image, {
      headers: {
        "Cache-Control": "no-store",
        "Content-Type":
          contentTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT" || code === "ENOTDIR") {
      return new Response(null, { status: 404 });
    }
    throw error;
  }
};

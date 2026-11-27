import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import Markdoc from "@markdoc/markdoc";
import { parse as parseYaml } from "yaml";

const postsDirectory = join(process.cwd(), "posts/content/md");

interface Post {
  slug: string;
  title: string;
  publishedDate?: string;
  html: string;
}

function parsePost(slug: string, source: string): Post {
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!frontmatter) throw new Error(`Post "${slug}" has no frontmatter`);

  const metadata = parseYaml(frontmatter[1]) as {
    title?: string;
    publishedDate?: string | Date;
  };
  const body = source.slice(frontmatter[0].length);
  const tree = Markdoc.transform(Markdoc.parse(body));

  return {
    slug,
    title: metadata.title ?? slug,
    publishedDate: metadata.publishedDate?.toString(),
    html: Markdoc.renderers.html(tree),
  };
}

export async function getPosts(): Promise<Post[]> {
  const files = await readdir(postsDirectory);
  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdoc"))
      .map(async (file) => {
        const slug = file.slice(0, -".mdoc".length);
        return parsePost(
          slug,
          await readFile(join(postsDirectory, file), "utf8"),
        );
      }),
  );

  return posts;
}

export async function getPost(slug: string): Promise<Post | undefined> {
  // Keep the requested path to a single filename inside the posts directory.
  if (!/^[\w-]+$/.test(slug)) return undefined;

  try {
    return parsePost(
      slug,
      await readFile(join(postsDirectory, `${slug}.mdoc`), "utf8"),
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
}

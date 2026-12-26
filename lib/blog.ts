import { getOk } from "./http";

const BLOG_URL = "https://blog.wlstmd.cloud";

// Tistory has no CORS-enabled API, so the post count is read at build time.
export async function getBlogPostCount(): Promise<number | null> {
  try {
    const m = (await getOk(BLOG_URL)).match(/분류 전체보기\s*<span[^>]*>\((\d+)\)/);
    if (m) return Number(m[1]);
  } catch {}

  try {
    const posts = (await getOk(`${BLOG_URL}/sitemap.xml`)).match(/<loc>https:\/\/blog\.wlstmd\.cloud\/\d+<\/loc>/g);
    if (posts?.length) return posts.length;
  } catch {}

  console.warn("[blog] could not read post count, falling back");
  return null;
}

export function formatPostCount(count: number | null) {
  return count === null ? "40+" : String(count);
}

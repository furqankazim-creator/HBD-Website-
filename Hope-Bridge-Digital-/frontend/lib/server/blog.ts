import { blogPosts, type BlogPost } from "@/lib/blog";
import { getDb } from "./db";

type BlogDoc = BlogPost & { status: "draft" | "published"; createdAt?: Date };

/** Published Mongo posts override built-in articles with the same slug and add new articles. */
export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  try {
    const rows = await (await getDb()).collection<BlogDoc>("blog_posts")
      .find({ status: "published" }, { projection: { _id: 0, status: 0, createdAt: 0 } })
      .sort({ published: -1 }).toArray();
    const bySlug = new Map(rows.map((post) => [post.slug, post]));
    const merged = blogPosts.map((post) => bySlug.get(post.slug) ?? post);
    for (const post of rows) if (!blogPosts.some((seed) => seed.slug === post.slug)) merged.push(post);
    return merged.sort((a, b) => b.published.localeCompare(a.published));
  } catch {
    return [...blogPosts].sort((a, b) => b.published.localeCompare(a.published));
  }
}

export async function getPublishedBlogPost(slug: string): Promise<BlogPost | undefined> {
  try {
    const post = await (await getDb()).collection<BlogDoc>("blog_posts").findOne(
      { slug, status: "published" }, { projection: { _id: 0, status: 0, createdAt: 0 } },
    );
    if (post) return post;
  } catch {}
  return blogPosts.find((post) => post.slug === slug);
}

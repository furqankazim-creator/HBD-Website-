import { ApiError, getDb } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { body, handler, ok, str } from "@/lib/server/http";
import { blogPosts, type BlogPost } from "@/lib/blog";

export const dynamic = "force-dynamic";

function clean(input: Record<string, unknown>): Omit<BlogPost, "published" | "updated"> & { published?: string; updated?: string; status: "draft" | "published" } {
  const slug = str(input.slug, 100).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const title = str(input.title, 150), description = str(input.description, 300), keyword = str(input.keyword, 100);
  const cover = input.cover && typeof input.cover === "object" ? input.cover as BlogPost["cover"] : null;
  const intro = Array.isArray(input.intro) ? input.intro.filter((x): x is string => typeof x === "string" && !!x.trim()).slice(0, 8) : [];
  const sections = Array.isArray(input.sections) ? input.sections.slice(0, 20) as BlogPost["sections"] : [];
  const faqs = Array.isArray(input.faqs) ? input.faqs.filter((x): x is [string, string] => Array.isArray(x) && typeof x[0] === "string" && typeof x[1] === "string").slice(0, 20) : [];
  const links = (value: unknown): BlogPost["products"] => Array.isArray(value) ? value.filter((x): x is {label:string;href:string} => !!x && typeof x.label === "string" && typeof x.href === "string").slice(0, 20) : [];
  const sources = links(input.sources);
  const keywords = Array.isArray(input.keywords) ? input.keywords.filter((x): x is string => typeof x === "string" && !!x.trim()).slice(0, 20) : [];
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || title.length < 12 || description.length < 40 || !keyword || !cover?.alt || !cover.tint || !cover.tint2 || !Array.isArray(cover.emoji) || intro.length === 0 || sections.length === 0) {
    throw new ApiError(400, "Add a valid slug, title, description, keyword, cover, introduction and at least one section.");
  }
  const status = input.status === "published" ? "published" : "draft";
  return {
    slug, title, description, keyword, keywords, tag: str(input.tag, 60) || "Parent guides",
    published: str(input.published, 10) || new Date().toISOString().slice(0, 10),
    updated: new Date().toISOString().slice(0, 10),
    readMinutes: Math.min(60, Math.max(1, Number(input.readMinutes) || 5)),
    cover, intro, sections, faqs, products: links(input.products), sources,
    status,
  };
}

export const GET = handler(async () => {
  await requireAdmin();
  const rows = await (await getDb()).collection("blog_posts").find({}, { projection: { _id: 0 } }).sort({ updated: -1 }).toArray();
  return ok({ posts: rows, builtIn: blogPosts.map((p) => ({ ...p, status: "published" })) });
});

export const POST = handler(async (req) => {
  await requireAdmin();
  const post = clean(await body(req));
  const db = await getDb();
  if (await db.collection("blog_posts").findOne({ slug: post.slug })) throw new ApiError(409, "That blog slug already exists.");
  if (blogPosts.some((p) => p.slug === post.slug)) throw new ApiError(409, "That slug belongs to a built-in article. Edit it through its built-in entry instead.");
  await db.collection("blog_posts").insertOne({ ...post, createdAt: new Date() });
  return ok({ slug: post.slug }, 201);
});

export const PATCH = handler(async (req) => {
  await requireAdmin();
  const post = clean(await body(req));
  const col = (await getDb()).collection("blog_posts");
  const exists = await col.findOne({ slug: post.slug });
  if (!exists && !blogPosts.some((p) => p.slug === post.slug)) throw new ApiError(404, "Article not found.");
  await col.updateOne({ slug: post.slug }, { $set: post, $setOnInsert: { createdAt: new Date() } }, { upsert: true });
  return ok();
});

export const DELETE = handler(async (req) => {
  await requireAdmin();
  const slug = str(new URL(req.url).searchParams.get("slug"), 100);
  const result = await (await getDb()).collection("blog_posts").deleteOne({ slug });
  if (!result.deletedCount) throw new ApiError(404, "Admin-created article not found.");
  return ok();
});

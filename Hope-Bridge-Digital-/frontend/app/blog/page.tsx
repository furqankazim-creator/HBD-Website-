import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, emClass, h1Class, leadClass, cx } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { getPublishedBlogPosts } from "@/lib/server/blog";
import { BlogCard } from "@/components/BlogCards";
import { site, siteUrl } from "@/lib/site";

const blogTitle = "Parenting Guides: Autism, ADHD, Speech & Learning";
const blogDescription =
  "Practical guides for parents and teachers on autism, ADHD, speech delay, occupational therapy, behavior, sleep and learning at home.";

export const metadata: Metadata = {
  title: { absolute: blogTitle },
  description: blogDescription,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", siteName: site.name, locale: "en_US", url: "/blog", title: `${site.name} Blog`, description: blogDescription, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} Blog` }] },
  twitter: { card: "summary_large_image", title: `${site.name} Blog`, description: blogDescription, images: ["/opengraph-image"] },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPublishedBlogPosts();
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          url: `${siteUrl}/blog`,
          name: `${site.name} Blog`,
          publisher: { "@id": `${siteUrl}/#org` },
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${siteUrl}/blog/${p.slug}`, datePublished: p.published })),
        }}
      />
      <section className="relative isolate overflow-hidden bg-bg bg-grid-kid pt-32 pb-12 sm:pt-36">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-7 inline-flex items-center rounded-full border border-line bg-surface/90 px-4 py-1.5 text-xs font-bold text-muted shadow-xs">
            <Link href="/" className="no-underline transition hover:text-ink">Home</Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-ink">Blog</span>
          </nav>
          <h1 className={h1Class}>
            Guides for <span className={emClass}>every</span> child
          </h1>
          <p className={cx(leadClass, "mt-5 max-w-[720px]")}>
            Simple, practical guides on autism, AAC, routines and learning at home, for parents, teachers and therapists.
          </p>
        </Container>
      </section>

      <Section className="pt-6! md:pt-8!">
        <Container>
          {posts[0] && <BlogCard post={posts[0]} wide featured priority headingLevel="h2" className="min-h-[460px] md:min-h-[440px]" sizes="100vw" />}
          {posts.length > 1 && (
            <>
              <h2 className="mt-14 mb-6 text-3xl">More guides</h2>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {posts.slice(1).map((p) => (
                  <li key={p.slug} className="grid">
                    <BlogCard post={p} className="min-h-[460px]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  </li>
                ))}
              </ul>
            </>
          )}
        </Container>
      </Section>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, Mail, Sparkles } from "lucide-react";
import { Container, cx } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { NewsletterForm } from "@/components/NewsletterForm";
import { BlogCard, BlogCoverArt, SymbolBoard } from "@/components/BlogCards";
import type { BlogFigure } from "@/lib/blog";
import { getPublishedBlogPost, getPublishedBlogPosts } from "@/lib/server/blog";
import { site, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublishedBlogPost((await params).slug);
  if (!post) return {};
  // Google shows about 60 characters of a title. Use the short SEO title on its own (the long title stays on the page);
  // for posts without one, add the site name only when the result still fits.
  const branded = `${post.title} | ${site.name}`;
  const title = post.seoTitle ? { absolute: post.seoTitle } : branded.length <= 60 ? post.title : { absolute: post.title };
  const images = post.cover.image ? [{ url: post.cover.image, alt: post.cover.alt }] : undefined;
  return {
    title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      siteName: site.name,
      locale: "en_US",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [site.name],
      section: post.tag,
      tags: post.keywords,
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle ?? post.title,
      description: post.description,
      ...(images && { images }),
    },
  };
}

const date = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const prose = "text-[1.1rem] leading-[1.8] font-medium text-ink-soft";

function Figure({ figure, tint }: { figure: BlogFigure; tint: string }) {
  return (
    <figure className="my-2">
      <div className="overflow-hidden rounded-[1.6rem] border-2 border-[#10201f] shadow-[5px_5px_0_#10201f]" style={{ background: tint }}>
        {figure.src ? (
          <Image src={figure.src} alt={figure.alt} width={1263} height={893} sizes="(min-width: 1024px) 720px, 100vw" className="h-auto w-full" />
        ) : (
          figure.symbols && (
            <div className="flex justify-center px-4 py-8 sm:py-10" role="img" aria-label={figure.alt}>
              <SymbolBoard symbols={figure.symbols} cols={4} className="w-full max-w-[520px]" />
            </div>
          )
        )}
      </div>
      <figcaption className="mt-3 text-sm font-semibold text-muted">{figure.caption}</figcaption>
    </figure>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPublishedBlogPost((await params).slug);
  if (!post) notFound();
  const url = `${siteUrl}/blog/${post.slug}`;
  const others = (await getPublishedBlogPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);
  const toc = [...post.sections.map((s) => ({ id: slugify(s.h2), label: s.h2 })), { id: "faq", label: "Questions parents ask" }];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              url,
              mainEntityOfPage: url,
              datePublished: post.published,
              dateModified: post.updated,
              keywords: post.keywords.join(", "),
              author: { "@type": "Organization", name: site.name, url: siteUrl },
              publisher: { "@id": `${siteUrl}/#org` },
              image: post.cover.image ? `${siteUrl}${post.cover.image}` : `${siteUrl}/opengraph-image`,
            },
            { "@type": "FAQPage", mainEntity: post.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
              ],
            },
          ],
        }}
      />

      {/* Header: title on the left, artwork on the right */}
      <header className="relative isolate overflow-hidden pt-28 pb-12 sm:pt-32 md:pb-16" style={{ background: `linear-gradient(180deg, ${post.cover.tint}, var(--color-bg))` }}>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-7 inline-flex flex-wrap items-center rounded-full border border-[#10201f]/15 bg-white/80 px-4 py-1.5 text-xs font-bold text-[#10201f]/70 shadow-xs">
            <Link href="/" className="no-underline transition hover:text-[#10201f]">Home</Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/blog" className="no-underline transition hover:text-[#10201f]">Blog</Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-[#10201f]">{post.tag}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#10201f]/60">{post.tag}</p>
              <h1 className="mt-3 text-[clamp(2.3rem,4.8vw,4rem)] leading-[1.02] text-[#10201f] text-balance">{post.title}</h1>
              <p className="mt-5 max-w-[600px] text-lg font-semibold text-[#10201f]/75">{post.description}</p>
              <ul className="mt-7 flex flex-wrap gap-2.5 text-sm font-bold text-[#10201f]">
                <li className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#10201f] bg-white px-3.5 py-1.5"><BookOpen size={15} aria-hidden="true" /> {site.name}</li>
                <li className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#10201f] bg-white px-3.5 py-1.5"><Clock size={15} aria-hidden="true" /> {post.readMinutes} min read</li>
                <li className="inline-flex items-center rounded-full border-2 border-[#10201f] bg-white px-3.5 py-1.5"><time dateTime={post.published}>{date(post.published)}</time></li>
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-2 border-[#10201f] shadow-[7px_7px_0_#10201f] lg:aspect-[16/10]">
              <BlogCoverArt cover={post.cover} priority sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </div>
        </Container>
      </header>

      <Container className="py-14 md:py-20">
        <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          {/* Sidebar: contents and resources (sticky on laptops, shown first on phones) */}
          <aside className="lg:order-last">
            <div className="grid gap-5 lg:sticky lg:top-28">
              <nav aria-label="In this guide" className="rounded-[1.4rem] border-2 border-[#10201f] bg-surface p-5 shadow-[4px_4px_0_#10201f]">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-muted">In this guide</p>
                <ol className="grid gap-1 text-[0.95rem] font-bold">
                  {toc.map((t, i) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="flex gap-2.5 rounded-lg px-2 py-1.5 no-underline transition hover:bg-[#ffe45e]/50">
                        <span className="text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        <span>{t.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              {post.products.length > 0 && (
                <div className="hidden rounded-[1.4rem] border-2 border-[#10201f] p-5 shadow-[4px_4px_0_#10201f] lg:block" style={{ background: post.cover.tint }}>
                  <p className="flex items-center gap-2 font-extrabold text-[#10201f]"><Sparkles size={16} aria-hidden="true" /> Ready-made resources</p>
                  <ul className="mt-3 grid gap-2">
                    {post.products.map((l) => (
                      <li key={l.href + l.label}>
                        <Link href={l.href} className="text-sm font-bold text-[#10201f] underline underline-offset-4">{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>

          <div className="min-w-0 max-w-[740px]">
            <div className="grid gap-5">
              {post.intro.map((p, i) => (
                <p key={p} className={cx(prose, i === 0 && "text-[1.25rem] leading-[1.7] text-ink first-letter:float-left first-letter:mr-2 first-letter:text-[3.6rem] first-letter:leading-[0.9] first-letter:font-extrabold first-letter:text-brand")}>
                  {p}
                </p>
              ))}
            </div>

            {post.sections.map((s, n) => (
              <section key={s.h2} id={slugify(s.h2)} className="mt-14 scroll-mt-28">
                <p className="text-sm font-extrabold text-brand tabular-nums">{String(n + 1).padStart(2, "0")}</p>
                <h2 className="mt-1 text-[clamp(1.7rem,3vw,2.3rem)] leading-tight">{s.h2}</h2>
                <div className="mt-4 grid gap-5">
                  {s.paras?.map((p) => <p key={p} className={prose}>{p}</p>)}
                  {s.list && (
                    <ul className="grid gap-3">
                      {s.list.map((li) => {
                        const i = li.indexOf(": ");
                        return (
                          <li key={li} className={cx(prose, "rounded-2xl border border-line bg-surface px-5 py-3.5 shadow-xs")}>
                            {i > 0 && i < 40 ? (<><strong className="text-ink">{li.slice(0, i)}:</strong>{li.slice(i + 1)}</>) : li}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {s.after?.map((p) => <p key={p} className={prose}>{p}</p>)}
                  {s.figure && <Figure figure={s.figure} tint={post.cover.tint} />}
                </div>
              </section>
            ))}

            {post.products.length > 0 && (
              <aside className="relative mt-16 overflow-hidden rounded-[1.8rem] border-2 border-[#10201f] p-7 shadow-[5px_5px_0_#10201f] sm:p-9" style={{ background: `linear-gradient(135deg, ${post.cover.tint}, ${post.cover.tint2})` }}>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#10201f]/65">From the shop</p>
                <p className="mt-2 max-w-[460px] text-2xl font-extrabold leading-tight text-[#10201f]">Ready-made resources for this guide</p>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {post.products.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="inline-flex items-center gap-2 rounded-full border-2 border-[#10201f] bg-white px-4 py-2 text-sm font-extrabold text-[#10201f] no-underline shadow-[3px_3px_0_#10201f] transition hover:-translate-y-0.5 hover:bg-[#ffe45e]">
                        {l.label} <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            <section id="faq" className="mt-16 scroll-mt-28">
              <h2 className="text-[clamp(1.7rem,3vw,2.3rem)] leading-tight">Questions parents ask</h2>
              <div className="mt-5 grid gap-3">
                {post.faqs.map(([q, a]) => (
                  <details key={q} className="group rounded-[1.2rem] border-2 border-[#10201f]/15 bg-surface p-5 transition open:border-[#10201f] open:shadow-[4px_4px_0_#10201f]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold text-ink">
                      {q}
                      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#ffe45e] text-xl leading-none text-[#10201f] transition group-open:rotate-45">+</span>
                    </summary>
                    <p className={cx(prose, "mt-3")}>{a}</p>
                  </details>
                ))}
              </div>
            </section>

            <aside aria-labelledby="blog-signup" className="mt-14 rounded-[1.6rem] border-2 border-[#10201f] bg-[#fff6c9] p-6 shadow-[6px_6px_0_#10201f] md:p-8">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#10201f]/70">
                <Mail size={14} aria-hidden="true" /> Free for parents
              </p>
              <h2 id="blog-signup" className="mt-2 text-[clamp(1.5rem,2.6vw,2rem)] leading-tight text-[#10201f]">
                Get new guides by email
              </h2>
              <p className="mt-2 max-w-[520px] font-semibold text-[#10201f]/75">
                Simple ideas for home and school, new printables and app updates. No spam, and you can unsubscribe any time.
              </p>
              <div className="mt-5">
                <NewsletterForm source={`blog:${post.slug}`} variant="light" label="Your email" />
              </div>
            </aside>

            <p className="mt-12 rounded-2xl border border-line bg-bg-alt p-5 text-sm font-semibold text-ink-soft">
              This guide is general information, not medical advice. Every child is different: for advice about your child, talk to a
              speech-language therapist, doctor or other qualified professional.
            </p>

            {post.sources.length > 0 && (
              <div className="mt-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-muted">Sources and further reading</p>
                <ul className="mt-2 grid gap-1.5">
                  {post.sources.map((l) => (
                    <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline underline-offset-4">{l.label}</a></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Container>

      {others.length > 0 && (
        <section className="border-t border-line bg-bg-alt py-16 md:py-20">
          <Container>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)]">Keep reading</h2>
              <Link href="/blog" className="font-extrabold underline underline-offset-4">All guides</Link>
            </div>
            <ul className="grid gap-5 md:grid-cols-2 lg:gap-6">
              {others.map((p) => (
                <li key={p.slug} className="grid">
                  <BlogCard post={p} wide className="min-h-[400px] md:min-h-[340px]" sizes="(min-width: 768px) 50vw, 100vw" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </article>
  );
}

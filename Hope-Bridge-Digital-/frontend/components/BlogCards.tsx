import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cx } from "@/components/ui";
import type { BlogCover as Cover, BlogPost } from "@/lib/blog";

const fluent = (code: string) => `/fluent/${code}.webp`;

/** A small picture-symbol board, like a low-tech AAC board. */
export function SymbolBoard({ symbols, className, cols = 2 }: { symbols: [string, string][]; className?: string; cols?: number }) {
  return (
    <div
      className={cx("grid gap-2 rounded-[1.3rem] border-2 border-[#10201f] bg-white/90 p-2.5 shadow-[4px_4px_0_#10201f]", className)}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {symbols.map(([img, word]) => (
        <div key={img + word} className="flex flex-col items-center rounded-xl border border-[#10201f]/15 bg-[#fffdf6] px-1.5 pt-2 pb-1.5">
          <Image src={`/angel-words/${img}.webp`} alt="" width={96} height={96} className="size-[clamp(2.2rem,5vw,3.4rem)] object-contain" />
          <span className="mt-1 text-[0.7rem] font-extrabold text-[#10201f] sm:text-xs">{word}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * The artwork behind a card or a post header. `fade` paints the card colour over the top (or left) of the picture so text stays readable.
 */
export function BlogCoverArt({ cover, fade, wide, priority, sizes }: { cover: Cover; fade?: boolean; wide?: boolean; priority?: boolean; sizes: string }) {
  // Where the picture sits: full bleed in a post header; the lower part of a tall card; the right side of a wide card (from tablet size up).
  const place = !fade
    ? "inset-0"
    : wide
      ? "inset-x-0 bottom-0 top-[38%] md:inset-y-0 md:left-[36%] md:top-0"
      : "inset-x-0 bottom-0 top-[38%]";
  const down = `linear-gradient(180deg, ${cover.tint} 0%, ${cover.tint} 30%, ${cover.tint}b3 40%, ${cover.tint}00 54%)`;
  const across = `linear-gradient(90deg, ${cover.tint} 0%, ${cover.tint} 38%, ${cover.tint}00 60%)`;
  return (
    <div aria-hidden={fade ? true : undefined} className="absolute inset-0 overflow-hidden" style={{ background: `linear-gradient(135deg, ${cover.tint}, ${cover.tint2})` }}>
      <div className={cx("absolute", place)}>
        {cover.image ? (
          <Image
            src={cover.image}
            alt={fade ? "" : cover.alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cx(cover.fit === "contain" ? "object-contain" : "object-cover", "object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none")}
          />
        ) : (
          cover.symbols && (
            <div className={cx("flex h-full items-center justify-center", fade && (wide ? "pb-20 md:pb-0" : "pb-20"))}>
              <SymbolBoard
                symbols={cover.symbols}
                className={cx(
                  "transition-transform duration-700 group-hover:-rotate-1 group-hover:scale-[1.04] motion-reduce:transition-none",
                  fade ? "w-[min(70%,290px)] rotate-3" : "w-[min(60%,360px)] -rotate-2"
                )}
              />
            </div>
          )
        )}
      </div>
      {fade && !wide && <div className="absolute inset-0" style={{ background: down }} />}
      {fade && wide && (
        <>
          <div className="absolute inset-0 md:hidden" style={{ background: down }} />
          <div className="absolute inset-0 hidden md:block" style={{ background: across }} />
        </>
      )}
      {!cover.image && cover.emoji.map((e, i) => (
        <Image
          key={e}
          src={fluent(e)}
          alt=""
          width={256}
          height={256}
          className={cx(
            "pointer-events-none absolute drop-shadow-[0_10px_14px_rgb(16_32_31/0.22)] transition-transform duration-700 motion-reduce:transition-none",
            i === 0
              ? cx(
                  "size-[clamp(3rem,8vw,5rem)] rotate-[8deg] group-hover:-translate-y-1.5 group-hover:rotate-0",
                  fade && !wide ? "right-[5%] top-[36%]" : fade ? "right-[5%] top-[36%] md:top-[7%]" : "right-[5%] top-[6%]"
                )
              : "bottom-[6%] right-[6%] size-[clamp(2.4rem,6vw,3.6rem)] -rotate-12 group-hover:translate-y-1"
          )}
        />
      ))}
    </div>
  );
}

/** Editorial card: coloured artwork, category, big title and a "Read guide" pill. */
export function BlogCard({ post, wide, featured, className, priority, sizes = "(min-width: 1024px) 40vw, 100vw", headingLevel = "h3" }: {
  post: BlogPost;
  wide?: boolean;
  /** The big lead card: larger title and the summary line. */
  featured?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  if (!wide && post.cover.image) {
    return (
      <article className={cx("group relative isolate flex min-h-[400px] flex-col overflow-hidden rounded-[1.8rem] border-2 border-[#10201f] bg-white shadow-[5px_5px_0_#10201f] transition duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_#10201f] motion-reduce:transition-none", className)}>
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b-2 border-[#10201f] bg-white" style={post.cover.fill ? { background: post.cover.fill } : undefined}>
          <Image src={post.cover.image} alt={post.cover.alt} fill priority={priority} sizes={sizes} style={post.cover.focus ? { objectPosition: post.cover.focus } : undefined} className={cx(post.cover.fill ? "object-contain" : "object-cover", "object-center transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none")} />
        </div>
        <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
          <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-[#10201f]/65">{post.tag}</p>
          <H className={cx("mt-2 font-display font-normal leading-[1.05] tracking-[0.01em] text-[#10201f] text-balance", featured ? "text-[clamp(1.9rem,3.4vw,3rem)]" : "text-[clamp(1.45rem,2vw,1.9rem)]")}>
            <Link href={`/blog/${post.slug}`} className="no-underline outline-none after:absolute after:inset-0 after:z-20 after:rounded-[1.6rem] focus-visible:after:ring-4 focus-visible:after:ring-[#ffe45e]">{post.title}</Link>
          </H>
          {featured && <p className="mt-3 font-semibold text-[#10201f]/75">{post.description}</p>}
          <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#10201f] bg-white px-4 py-2 text-sm font-extrabold text-[#10201f] shadow-[3px_3px_0_#10201f] transition group-hover:bg-[#ffe45e]">
            Read guide · {post.readMinutes} min <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </article>
    );
  }
  return (
    <article
      className={cx(
        "group relative isolate flex min-h-[400px] flex-col overflow-hidden rounded-[1.8rem] border-2 border-[#10201f] shadow-[5px_5px_0_#10201f] transition duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_#10201f] motion-reduce:transition-none",
        className
      )}
    >
      <BlogCoverArt cover={post.cover} fade wide={wide} priority={priority} sizes={sizes} />
      <div className={cx("relative z-10 flex flex-1 flex-col p-6 sm:p-8", wide && "md:max-w-[52%]")}>
        <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-[#10201f]/65">{post.tag}</p>
        <H className={cx("mt-3 font-display font-normal leading-[1.05] tracking-[0.01em] text-[#10201f] text-balance", featured ? "text-[clamp(1.9rem,3.4vw,3rem)]" : "text-[clamp(1.45rem,2vw,1.9rem)]")}>
          <Link href={`/blog/${post.slug}`} className="no-underline outline-none after:absolute after:inset-0 after:z-20 after:rounded-[1.6rem] focus-visible:after:ring-4 focus-visible:after:ring-[#ffe45e]">
            {post.title}
          </Link>
        </H>
        {featured && <p className="mt-4 hidden max-w-[440px] font-semibold text-[#10201f]/75 md:block">{post.description}</p>}
        <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#10201f] bg-white px-4 py-2 text-sm font-extrabold text-[#10201f] shadow-[3px_3px_0_#10201f] transition group-hover:bg-[#ffe45e]">
          Read guide · {post.readMinutes} min
          <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}

/** Newest posts: one large lead card across the top, then two cards side by side. */
export function BlogBento({ posts }: { posts: BlogPost[] }) {
  const [first, ...rest] = posts;
  if (!first) return null;
  return (
    <div className="grid gap-5 lg:gap-6">
      <BlogCard post={first} wide featured className="min-h-[460px] md:min-h-[420px]" sizes="100vw" />
      {rest.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {rest.slice(0, 2).map((p) => (
            <BlogCard key={p.slug} post={p} wide className="min-h-[420px] md:min-h-[330px]" sizes="(min-width: 768px) 50vw, 100vw" />
          ))}
        </div>
      )}
    </div>
  );
}

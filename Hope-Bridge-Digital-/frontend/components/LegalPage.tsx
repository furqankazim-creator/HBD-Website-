import Link from "next/link";
import { Container, Section, h1Class } from "@/components/ui";
import { site } from "@/lib/site";

export type LegalSection = [heading: string, paragraphs: string[]];

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Shared layout for the privacy, terms and refund pages. */
export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <div>
      <section className="relative overflow-hidden bg-bg bg-grid-kid pt-32 pb-12 sm:pt-36 sm:pb-16">
        <Container>
          <div className="max-w-[900px]">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-ink-soft shadow-soft">
              <span className="size-2 rounded-full bg-brand" /> Hope Bridge Digital · Information & policies
            </p>
            <h1 className={h1Class}>{title}</h1>
            <p className="mt-5 max-w-[760px] text-lg leading-relaxed text-ink-soft">{intro}</p>
            <p className="mt-5 text-sm font-bold text-ink-soft">Effective December 19, 2026</p>
          </div>
        </Container>
      </section>
      <Section>
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[260px_minmax(0,780px)] lg:gap-16">
            <aside className="lg:sticky lg:top-28">
              <div className="rounded-[1.5rem] border border-line bg-surface p-5 shadow-soft sm:p-6">
                <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.16em] text-muted">On this page</p>
                <nav aria-label="On this page" className="grid gap-1">
                  {sections.map(([heading]) => (
                    <a key={heading} href={`#${slug(heading)}`} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-soft transition hover:bg-bg-alt hover:text-ink">{heading}</a>
                  ))}
                  <a href="#contact-us" className="rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-soft transition hover:bg-bg-alt hover:text-ink">Contact us</a>
                </nav>
                <div className="mt-5 rounded-2xl bg-bg-alt p-4 text-sm leading-relaxed text-ink-soft">
                  Need help with an order? Include your order number so we can find it quickly.
                </div>
              </div>
            </aside>
            <div className="min-w-0">
              <div className="mb-8 rounded-[1.5rem] border border-line bg-surface p-5 shadow-soft sm:p-7">
                <p className="text-base leading-relaxed text-ink-soft">We want our policies to be clear and useful. This page explains how our digital shop and website work in everyday language. Please contact us if anything is unclear.</p>
              </div>
              {sections.map(([heading, paragraphs], index) => (
                <section id={slug(heading)} key={heading} className="mb-5 scroll-mt-28 rounded-[1.5rem] border border-line bg-surface p-5 shadow-soft sm:p-7">
                  <div className="mb-4 flex items-start gap-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-extrabold text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <h2 className="pt-1 text-xl font-extrabold tracking-tight sm:text-2xl">{heading}</h2>
                  </div>
                  <div className="space-y-3 pl-0 text-[0.98rem] leading-relaxed text-ink-soft sm:pl-[52px]">
                    {paragraphs.map((p) => <p key={p}>{p}</p>)}
                  </div>
                </section>
              ))}
              <section id="contact-us" className="scroll-mt-28 rounded-[1.5rem] border border-line bg-bg-alt p-5 sm:p-7">
                <h2 className="mb-3 text-xl font-extrabold sm:text-2xl">Contact us</h2>
                <p className="text-ink-soft [&_a]:font-bold [&_a]:underline">
                  Write to <a href={`mailto:${site.email}`}>{site.email}</a> or use the <Link href="/#contact">contact form</Link>. For privacy requests, tell us the email address you used and what you would like us to do.
                </p>
              </section>
              <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6 text-sm font-bold [&_a]:rounded-full [&_a]:border [&_a]:border-line [&_a]:bg-surface [&_a]:px-4 [&_a]:py-2 [&_a]:text-ink-soft [&_a]:transition [&_a:hover]:text-ink">
                <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/refunds">Refunds</Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

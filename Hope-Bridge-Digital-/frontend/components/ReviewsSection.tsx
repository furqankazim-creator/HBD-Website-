import Link from "next/link";
import { ArrowRight, Check, MessageSquareHeart } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ReviewButton } from "@/components/ReviewForm";

/**
 * "Made for" cards: what each app or book range does for one audience.
 * Every fact here comes from the app and shop pages. When real reviews arrive,
 * add them as their own section with the reviewer's permission.
 */
const cards = [
  {
    audience: "Parents & families",
    product: "Angel Talk",
    href: "/apps/angel-talk",
    stat: "90 sec",
    statLabel: "to build a child's own talk board",
    text: "A gentle AAC app for non-verbal and speech-delayed children. A child taps pictures that speak out loud, and builds whole sentences like “I want water”.",
    points: ["Picture tiles that speak instantly", "Full boards in English and Arabic"],
    tone: "#e6f7f0",
  },
  {
    audience: "Speech therapists",
    product: "Angel Artic",
    href: "/apps/angel-artic",
    stat: "5 min",
    statLabel: "daily sound practice for ages 3 to 8",
    text: "A routine parents can follow at home and share with the therapist, moving step by step from single sounds to stories.",
    points: ["Watch-the-mouth guide for lips, teeth and tongue", "Free, no ads, works offline"],
    tone: "#e8f3ff",
  },
  {
    audience: "Clinics & therapy teams",
    product: "Nexia Bridge",
    href: "/apps/nexia-bridge",
    stat: "8 portals",
    statLabel: "one shared picture of each child",
    text: "Parents, behaviour, speech and OT therapists, teachers and supervisors each work in their own portal, around the same plan for the child.",
    points: ["Family chat and home tasks", "English and Arabic, right-to-left ready"],
    tone: "#fff3d1",
  },
  {
    audience: "Attention & focus",
    product: "Bloom Focus",
    href: "/apps/bloom-focus",
    stat: "15 games",
    statLabel: "training 12+ attention skills",
    text: "Playful focus games that adapt to every child, guided by their therapist and practised at home with favourite heroes.",
    points: ["Therapist Activity Builder", "Feelings check-in and Calm Corner"],
    tone: "#f2edff",
  },
  {
    audience: "Teachers & schools",
    product: "BloomLearn",
    href: "/apps/bloomlearn",
    stat: "Science",
    statLabel: "Video lessons now, with Math and English coming soon",
    text: "School chapters taught through short, calm video lessons, split into small stages a child can replay at their own pace.",
    points: ["English and Arabic captions", "A check-your-understanding question after every lesson"],
    tone: "#e6f7f0",
  },
  {
    audience: "Home & classroom readers",
    product: "E-books & printables",
    href: "/shop",
    stat: "229 books",
    statLabel: "113 interactive e-books and 116 printables",
    text: "Short illustrated stories where the child picks the right word on every page, from grammar and word study to tenses and daily routines.",
    points: ["E-books open in any web browser", "Printable PDFs for home or class"],
    tone: "#fff3d1",
  },
];

export function ReviewsSection() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card, index) => (
          <Reveal key={card.product} delay={(index % 3) * 90} className="h-full">
            <article className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[24px] border-2 border-[#10201f] bg-white p-5 shadow-[4px_4px_0_#10201f] transition duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_#10201f] sm:p-6">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: card.tone }} />
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full px-3 py-1 text-xs font-extrabold" style={{ background: card.tone }}>{card.audience}</span>
                <span className="text-xs font-bold text-ink-soft">{card.product}</span>
              </div>
              <p className="font-display text-3xl leading-none text-[#0f9f6e]">{card.stat}</p>
              <p className="mt-1 text-sm font-extrabold">{card.statLabel}</p>
              <p className="mt-3 flex-1 text-[0.95rem] font-semibold leading-relaxed text-ink-soft">{card.text}</p>
              <ul className="mt-4 grid gap-1.5 border-t border-[#10201f]/10 pt-4">
                {card.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm font-bold">
                    <Check size={16} strokeWidth={3} aria-hidden="true" className="mt-0.5 shrink-0 text-[#0f9f6e]" /> {point}
                  </li>
                ))}
              </ul>
              <Link href={card.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold no-underline transition group-hover:gap-2.5">
                {card.href === "/shop" ? "Browse the shop" : `See ${card.product}`} <ArrowRight size={16} strokeWidth={3} aria-hidden="true" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[24px] border-2 border-dashed border-[#10201f]/30 bg-white/70 p-5 text-center sm:flex-row sm:text-left">
        <p className="flex items-center gap-3 text-[0.95rem] font-semibold text-ink-soft">
          <MessageSquareHeart size={28} aria-hidden="true" className="shrink-0 text-[#ff6b4a]" />
          <span><b className="text-[#10201f]">Used one of our apps or books?</b> We&apos;d love to hear how it went. Your review helps other families choose.</span>
        </p>
        <ReviewButton className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 border-[#10201f] bg-[#ffd23f] px-5 text-sm font-extrabold shadow-[3px_3px_0_#10201f] transition hover:-translate-y-0.5">
          Share your review <ArrowRight size={16} strokeWidth={3} aria-hidden="true" />
        </ReviewButton>
      </div>
    </div>
  );
}

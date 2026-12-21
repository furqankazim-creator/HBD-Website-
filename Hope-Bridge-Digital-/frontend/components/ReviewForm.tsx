"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2, Star, X } from "lucide-react";

const PRODUCTS = ["Angel Talk", "Angel Artic", "BloomLearn", "Bloom Focus", "Nexia Bridge", "Spell Pals", "Kids Learning App", "E-books & printables", "Something else"];
const ROLES = ["Parent or carer", "Teacher", "Speech therapist", "Other therapist", "Clinic or school", "Other"];

const field = "min-h-12 w-full rounded-xl border-2 border-[#10201f] bg-white px-4 font-semibold outline-none focus:shadow-[3px_3px_0_#10201f]";

/** The review form in a popup. `product` pre-fills the "What are you reviewing?" field. */
export function ReviewDialog({ open, onClose, product = "" }: { open: boolean; onClose: () => void; product?: string }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const first = useRef<HTMLInputElement>(null);

  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    setState("idle"); setError(""); setRating(0); setHover(0);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => first.current?.focus(), 50);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); clearTimeout(t); document.body.style.overflow = prev; };
  }, [open]);

  if (!open) return null;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    if (!rating) { setError("Please choose a star rating."); return; }
    setState("sending"); setError("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: d.get("name"), email: d.get("email"), role: d.get("role"), product: d.get("product"),
          review: d.get("review"), rating, consent: d.get("consent") === "on", website: d.get("website"),
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Something went wrong. Please try again.");
      setState("sent");
    } catch (x) {
      setState("idle");
      setError(x instanceof Error ? x.message : "Something went wrong. Please try again.");
    }
  }

  const shown = hover || rating;
  const labels = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

  return (
    <div className="fixed inset-0 z-[110] grid place-items-center overflow-y-auto bg-[#10201f]/55 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-labelledby="review-title" className="relative my-6 w-full max-w-lg rounded-[28px] border-2 border-[#10201f] bg-white p-6 text-left shadow-[7px_7px_0_#10201f] sm:p-8">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid size-10 cursor-pointer place-items-center rounded-full border-2 border-[#10201f] bg-[#fffdf5]">
          <X size={18} />
        </button>

        {state === "sent" ? (
          <div className="py-4 text-center">
            <CheckCircle2 size={48} className="mx-auto text-[#0f9f6e]" aria-hidden="true" />
            <h2 id="review-title" className="mt-4 font-display text-3xl">Thank you!</h2>
            <p className="mt-2 font-semibold leading-relaxed text-ink-soft">Your review has reached our team. It helps us improve, and helps other families choose.</p>
            <button type="button" onClick={onClose} className="mt-6 min-h-12 cursor-pointer rounded-full border-2 border-[#10201f] bg-[#ffd23f] px-6 font-extrabold shadow-[3px_3px_0_#10201f]">Close</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="review-title" className="pr-10 font-display text-3xl">Share your review</h2>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-soft">Tell us how one of our apps or books worked for you. It takes about a minute.</p>

            <fieldset className="mt-5">
              <legend className="mb-1.5 text-sm font-extrabold">Your rating</legend>
              <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => { setRating(n); setError(""); }} onMouseEnter={() => setHover(n)}
                    aria-label={`${n} star${n > 1 ? "s" : ""}`} aria-pressed={rating === n}
                    className="cursor-pointer rounded-lg p-1 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#10201f]">
                    <Star size={32} aria-hidden="true" className={n <= shown ? "fill-[#ffb703] text-[#e09b00]" : "text-[#10201f]/25"} />
                  </button>
                ))}
                <span className="ml-2 text-sm font-extrabold text-ink-soft" aria-live="polite">{labels[shown]}</span>
              </div>
            </fieldset>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-extrabold">Your name<input ref={first} name="name" required maxLength={100} autoComplete="name" className={field} /></label>
              <label className="grid gap-1.5 text-sm font-extrabold">Email<input name="email" type="email" required maxLength={254} autoComplete="email" className={field} /></label>
              <label className="grid gap-1.5 text-sm font-extrabold">I am a
                <select name="role" defaultValue="" className={field}>
                  <option value="">Choose…</option>
                  {ROLES.map((r) => <option key={r}>{r}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-extrabold">Reviewing
                <select name="product" defaultValue={product} className={field}>
                  <option value="">Choose…</option>
                  {product && !PRODUCTS.includes(product) && <option value={product}>{product}</option>}
                  {PRODUCTS.map((p) => <option key={p}>{p}</option>)}
                </select>
              </label>
            </div>

            <label className="mt-3 grid gap-1.5 text-sm font-extrabold">Your review
              <textarea name="review" required minLength={10} maxLength={3000} rows={4} placeholder="What did you or your child like? What could be better?" className={`${field} min-h-28 py-3`} />
            </label>

            <label className="mt-3 flex items-start gap-2.5 text-sm font-semibold text-ink-soft">
              <input name="consent" type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[#0f9f6e]" />
              You may show my review on the website with my first name. We never show your email.
            </label>

            {/* honeypot for bots */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />

            {error && <p role="alert" className="mt-4 rounded-xl border-2 border-[#c2410c] bg-[#fff1ec] px-4 py-2.5 text-sm font-bold text-[#9a3412]">{error}</p>}

            <button type="submit" disabled={state === "sending"} className="mt-5 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#10201f] bg-[#ff6b4a] px-6 font-extrabold text-white shadow-[3px_3px_0_#10201f] transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70">
              {state === "sending" ? <><Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending…</> : "Send my review"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

/** A button that opens the review form. */
export function ReviewButton({ className, product, children }: { className?: string; product?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>{children}</button>
      <ReviewDialog open={open} onClose={() => setOpen(false)} product={product} />
    </>
  );
}

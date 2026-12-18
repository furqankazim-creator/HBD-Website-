"use client";

import { useId, useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";

export function NewsletterForm({
  source = "footer",
  variant = "dark",
  label = "News & updates",
}: {
  source?: string;
  variant?: "dark" | "light";
  label?: string;
}) {
  const id = useId();
  const light = variant === "light";
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [err, setErr] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    setState("sending");
    setErr("");
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: d.get("email"), website: d.get("website"), source }),
      });
      if (!r.ok) throw new Error((await r.json()).error || "Could not subscribe.");
      setState("done");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Could not subscribe.");
      setState("idle");
    }
  }

  if (state === "done")
    return (
      <p role="status" className={light ? "inline-flex items-center gap-2 rounded-full border-2 border-[#10201f] bg-[#d9fff1] px-4 py-2 text-sm font-bold text-[#10201f]" : "inline-flex items-center gap-2 rounded-full border border-[#7dffd0]/40 bg-[#7dffd0]/10 px-4 py-2 text-sm font-bold text-[#7dffd0]"}>
        <Check size={16} /> You&apos;re on the list. Thank you!
      </p>
    );

  return (
    <form onSubmit={onSubmit} className="w-full max-w-[420px]">
      <label htmlFor={id} className={`mb-2 block text-[0.74rem] font-extrabold tracking-[0.2em] uppercase ${light ? "text-[#10201f]/60" : "text-white/45"}`}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          autoComplete="email"
          className={light ? "min-h-11 min-w-0 flex-1 rounded-full border-2 border-[#10201f] bg-white px-4 text-sm font-semibold text-[#10201f] outline-none placeholder:text-[#10201f]/40 focus:border-[#0f8f75]" : "min-h-11 min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-sm font-semibold text-white outline-none placeholder:text-white/45 focus:border-[#ffe45e]"}
        />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <button type="submit" disabled={state === "sending"} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#ffe45e] px-5 text-sm ${light ? "border-2 border-[#10201f]" : ""} font-extrabold text-[#10201f] transition hover:-translate-y-0.5 disabled:opacity-60`}>
          {state === "sending" ? "…" : <>Join <Send size={14} /></>}
        </button>
      </div>
      {err && <p role="alert" className={`mt-2 text-sm font-bold ${light ? "text-[#c2410c]" : "text-[#ff8a6b]"}`}>{err}</p>}
    </form>
  );
}

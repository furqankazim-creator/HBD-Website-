"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { ImagePlus, Plus, Save, Send, Trash2 } from "lucide-react";
import type { BlogLink, BlogPost, BlogSection } from "@/lib/blog";

type Entry = BlogPost & { status: "draft" | "published"; builtIn?: boolean };
type AdminForm = Omit<BlogPost, "sections" | "faqs" | "sources" | "products" | "intro" | "keywords"> & {
  status: "draft" | "published";
  keywords: string;
  intro: string;
  sections: BlogSection[];
  faqs: [string, string][];
  sources: BlogLink[];
  products: BlogLink[];
};
const box = "w-full rounded-xl border border-[#10201f]/20 bg-white px-3 py-2.5 text-sm font-semibold outline-none focus:border-[#7a5af5] focus:ring-4 focus:ring-[#7a5af5]/15";
const blank = (): AdminForm => ({ slug: "", title: "", description: "", keyword: "", keywords: "", published: new Date().toISOString().slice(0, 10), updated: "", readMinutes: 6, tag: "Parent guides", cover: { image: "", alt: "", tint: "#e8efff", tint2: "#c6d5ff", emoji: ["1f4da", "1f4ac"] }, intro: "", sections: [{ h2: "", paras: [""] }], faqs: [], products: [], sources: [], status: "draft" });

export function BlogManager({ flash }: { flash: (m: string) => void }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [form, setForm] = useState<AdminForm>(blank());
  const [selected, setSelected] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/admin/blog", { cache: "no-store" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not load articles.");
    const all: Entry[] = [...(data.posts || []), ...(data.builtIn || []).filter((p: Entry) => !(data.posts || []).some((x: Entry) => x.slug === p.slug))];
    setEntries(all.sort((a, b) => b.updated.localeCompare(a.updated)));
  }
  useEffect(() => { load().catch((e) => setError(e.message)); }, []);

  function select(entry?: Entry) {
    setError(""); setSelected(entry?.slug || "");
    if (!entry) return setForm(blank());
    const { builtIn, status, ...post } = entry;
    setForm({ ...post, status, keywords: post.keywords.join(", "), intro: post.intro.join("\n\n"), sections: post.sections, faqs: post.faqs, sources: post.sources, products: post.products });
  }
  function change<K extends keyof AdminForm>(key: K, value: AdminForm[K]) { setForm((old) => ({ ...old, [key]: value })); }

  async function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    setBusy(true); setError("");
    try {
      const data = new FormData(); data.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: data });
      const result = await res.json(); if (!res.ok) throw new Error(result.error || "Image upload failed.");
      change("cover", { ...form.cover, image: result.url }); flash("Cover image uploaded");
    } catch (e) { setError(e instanceof Error ? e.message : "Image upload failed."); }
    finally { setBusy(false); e.target.value = ""; }
  }

  async function save(publish = false) {
    setBusy(true); setError("");
    try {
      const payload = { ...form, status: publish ? "published" : form.status, keywords: form.keywords.split(",").map((x) => x.trim()).filter(Boolean), intro: form.intro.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean), sections: form.sections.map((section) => ({ ...section, paras: section.paras?.filter(Boolean), list: section.list?.filter(Boolean), after: section.after?.filter(Boolean), figure: section.figure?.src ? section.figure : undefined })), faqs: form.faqs.filter(([q, a]) => q.trim() && a.trim()), sources: form.sources.filter((x) => x.label.trim() && x.href.trim()), products: form.products.filter((x) => x.label.trim() && x.href.trim()) };
      const res = await fetch("/api/admin/blog", { method: selected ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await res.json(); if (!res.ok) throw new Error(result.error || "Could not save the article.");
      await load(); setSelected(form.slug); change("status", payload.status); flash(payload.status === "published" ? "Article published" : "Draft saved");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save the article."); }
    finally { setBusy(false); }
  }

  async function remove() {
    if (!selected || !confirm("Delete this admin-created article?")) return;
    setBusy(true);
    try { const res = await fetch(`/api/admin/blog?slug=${encodeURIComponent(selected)}`, { method: "DELETE" }); const result = await res.json(); if (!res.ok) throw new Error(result.error || "Could not delete."); await load(); select(); flash("Article deleted"); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not delete."); }
    finally { setBusy(false); }
  }

  return <div className="grid gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
    <aside className="rounded-2xl border border-[#10201f]/15 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-xl">Articles</h2><button onClick={() => select()} className="inline-flex items-center gap-1 rounded-lg bg-[#10201f] px-3 py-2 text-sm font-bold text-white"><Plus size={16}/> New</button></div>
      <ul className="grid max-h-[70vh] gap-2 overflow-y-auto">{entries.map((entry) => <li key={entry.slug}><button onClick={() => select(entry)} className={`w-full rounded-xl border p-3 text-left ${selected === entry.slug ? "border-[#7a5af5] bg-[#f4f1ff]" : "border-[#10201f]/10 hover:bg-[#f6f3ea]"}`}><span className="block text-sm font-extrabold">{entry.title}</span><span className="mt-1 flex gap-2 text-xs font-bold text-[#10201f]/55"><span>{entry.status}</span>{entry.builtIn && <span>Built in</span>}</span></button></li>)}</ul>
    </aside>
    <section className="rounded-2xl border border-[#10201f]/15 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-display text-2xl">{selected ? "Edit article" : "New article"}</h2><p className="text-sm font-semibold text-[#10201f]/55">Drafts stay private. Publishing makes the article public and adds it to the sitemap.</p></div>{selected && !entries.find((p) => p.slug === selected)?.builtIn && <button onClick={remove} disabled={busy} className="inline-flex items-center gap-2 rounded-lg border border-red-300 px-3 py-2 text-sm font-bold text-red-700"><Trash2 size={15}/> Delete</button>}</div>
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1 text-sm font-extrabold">Title<input className={box} value={form.title} onChange={(e) => change("title", e.target.value)}/></label>
        <label className="grid gap-1 text-sm font-extrabold">URL slug<input className={box} value={form.slug} onChange={(e) => change("slug", e.target.value)}/></label>
        <label className="grid gap-1 text-sm font-extrabold md:col-span-2">Search description<textarea className={box} rows={2} maxLength={300} value={form.description} onChange={(e) => change("description", e.target.value)}/></label>
        <label className="grid gap-1 text-sm font-extrabold">Primary keyword<input className={box} value={form.keyword} onChange={(e) => change("keyword", e.target.value)}/></label>
        <label className="grid gap-1 text-sm font-extrabold">Related keywords, comma separated<input className={box} value={form.keywords} onChange={(e) => change("keywords", e.target.value)}/></label>
        <label className="grid gap-1 text-sm font-extrabold">Category<input className={box} value={form.tag} onChange={(e) => change("tag", e.target.value)}/></label>
        <label className="grid gap-1 text-sm font-extrabold">Reading time, minutes<input type="number" min={1} max={60} className={box} value={form.readMinutes} onChange={(e) => change("readMinutes", Number(e.target.value))}/></label>
        <label className="grid gap-1 text-sm font-extrabold md:col-span-2">Introduction<textarea className={box} rows={5} value={form.intro} onChange={(e) => change("intro", e.target.value)} placeholder="Separate paragraphs with a blank line"/></label>
        <label className="grid gap-1 text-sm font-extrabold">Cover image URL<input className={box} value={form.cover.image || ""} onChange={(e) => change("cover", { ...form.cover, image: e.target.value })}/></label>
        <label className="flex items-end"><span className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#10201f]/20 px-3 py-2.5 text-sm font-bold"><ImagePlus size={16}/> Upload cover<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={upload} className="sr-only"/></span></label>
        <label className="grid gap-1 text-sm font-extrabold md:col-span-2">Image description (alt text)<input className={box} value={form.cover.alt} onChange={(e) => change("cover", { ...form.cover, alt: e.target.value })}/></label>
        <div className="grid gap-3 md:col-span-2">
          <div className="flex items-center justify-between"><h3 className="font-display text-xl">Article content</h3><button type="button" onClick={() => change("sections", [...form.sections, { h2: "", paras: [""] }])} className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-sm font-bold"><Plus size={15}/> Add section</button></div>
          {form.sections.map((section, i) => <div key={i} className="grid gap-3 rounded-xl border border-[#10201f]/15 bg-[#fbfaf6] p-4">
            <div className="flex items-center justify-between"><b>Section {i + 1}</b>{form.sections.length > 1 && <button type="button" aria-label={`Remove section ${i + 1}`} onClick={() => change("sections", form.sections.filter((_, n) => n !== i))} className="rounded p-1 text-red-700"><Trash2 size={16}/></button>}</div>
            <label className="grid gap-1 text-sm font-bold">Section heading<input className={box} value={section.h2} onChange={(e) => change("sections", form.sections.map((s, n) => n === i ? { ...s, h2: e.target.value } : s))}/></label>
            <label className="grid gap-1 text-sm font-bold">Paragraphs<textarea className={box} rows={4} value={(section.paras || []).join("\n\n")} onChange={(e) => change("sections", form.sections.map((s, n) => n === i ? { ...s, paras: e.target.value.split(/\n\s*\n/).filter(Boolean) } : s))} placeholder="Write this section in plain language"/></label>
            <label className="grid gap-1 text-sm font-bold">Optional list, one item per line<textarea className={box} rows={3} value={(section.list || []).join("\n")} onChange={(e) => change("sections", form.sections.map((s, n) => n === i ? { ...s, list: e.target.value.split("\n").filter(Boolean) } : s))}/></label>
            <details><summary className="cursor-pointer text-sm font-bold">Add an image inside this section (optional)</summary><div className="mt-3 grid gap-3"><input className={box} aria-label="Section image URL" placeholder="Image URL" value={section.figure?.src || ""} onChange={(e) => change("sections", form.sections.map((s, n) => n === i ? { ...s, figure: { src: e.target.value, alt: s.figure?.alt || "", caption: s.figure?.caption || "" } } : s))}/><input className={box} aria-label="Section image description" placeholder="Image description" value={section.figure?.alt || ""} onChange={(e) => change("sections", form.sections.map((s, n) => n === i ? { ...s, figure: { src: s.figure?.src || "", alt: e.target.value, caption: s.figure?.caption || "" } } : s))}/><input className={box} aria-label="Section image caption" placeholder="Caption" value={section.figure?.caption || ""} onChange={(e) => change("sections", form.sections.map((s, n) => n === i ? { ...s, figure: { src: s.figure?.src || "", alt: s.figure?.alt || "", caption: e.target.value } } : s))}/></div></details>
          </div>)}
        </div>
        <div className="grid gap-3 md:col-span-2">
          <div className="flex items-center justify-between"><h3 className="font-display text-xl">Frequently asked questions</h3><button type="button" onClick={() => change("faqs", [...form.faqs, ["", ""]])} className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-sm font-bold"><Plus size={15}/> Add question</button></div>
          {form.faqs.map(([q, a], i) => <div key={i} className="grid gap-2 rounded-xl border p-3 md:grid-cols-2"><input className={box} aria-label="Question" placeholder="Question" value={q} onChange={(e) => change("faqs", form.faqs.map((x, n) => n === i ? [e.target.value, a] : x))}/><div className="flex gap-2"><textarea className={box} aria-label="Answer" placeholder="Answer" rows={2} value={a} onChange={(e) => change("faqs", form.faqs.map((x, n) => n === i ? [q, e.target.value] : x))}/><button type="button" aria-label="Remove question" onClick={() => change("faqs", form.faqs.filter((_, n) => n !== i))} className="text-red-700"><Trash2 size={16}/></button></div></div>)}
        </div>
        <div className="grid gap-3 md:grid-cols-2 md:col-span-2">
          {([ ["sources", "Sources and further reading"], ["products", "Related resources" ] ] as const).map(([key, label]) => <div key={key} className="grid content-start gap-2"><div className="flex items-center justify-between"><h3 className="font-display text-lg">{label}</h3><button type="button" onClick={() => change(key, [...form[key], { label: "", href: "" }])} className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold"><Plus size={14}/> Add link</button></div>{form[key].map((link, i) => <div key={i} className="grid gap-2 rounded-lg border p-3"><input className={box} placeholder="Link title" value={link.label} onChange={(e) => change(key, form[key].map((x, n) => n === i ? { ...x, label: e.target.value } : x))}/><div className="flex gap-2"><input className={box} placeholder="Web address or site path" value={link.href} onChange={(e) => change(key, form[key].map((x, n) => n === i ? { ...x, href: e.target.value } : x))}/><button type="button" aria-label="Remove link" onClick={() => change(key, form[key].filter((_, n) => n !== i))} className="text-red-700"><Trash2 size={16}/></button></div></div>)}</div>)}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2"><button disabled={busy} onClick={() => save(false)} className="inline-flex items-center gap-2 rounded-full border-2 border-[#10201f] bg-white px-4 py-2.5 text-sm font-extrabold"><Save size={16}/> Save draft</button><button disabled={busy} onClick={() => save(true)} className="inline-flex items-center gap-2 rounded-full border-2 border-[#10201f] bg-[#ffe45e] px-4 py-2.5 text-sm font-extrabold"><Send size={16}/> Publish</button></div>
    </section>
  </div>;
}

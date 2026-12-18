"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Activity, Download, Eye, Globe2, MonitorSmartphone, RefreshCw, Users } from "lucide-react";

type Row = { name: string; views: number; visitors: number };
type Visit = { at: string; path: string; source: string; country: string; city: string; device: string; browser: string; os: string };
type Stats = {
  days: number;
  since: string;
  total: { views: number; visitors: number };
  today: { views: number; visitors: number };
  active: number;
  byDay: { day: string; views: number; visitors: number }[];
  pages: Row[];
  sources: Row[];
  countries: Row[];
  devices: Row[];
  browsers: Row[];
  recent: Visit[];
};

const card = "rounded-2xl border border-[#10201f]/15 bg-white shadow-[0_1px_0_rgba(16,32,31,0.04),0_8px_24px_-12px_rgba(16,32,31,0.18)]";
const RANGES = [
  { days: 1, label: "Today" },
  { days: 7, label: "7 days" },
  { days: 30, label: "30 days" },
  { days: 90, label: "90 days" },
];

let regionNames: Intl.DisplayNames | null = null;
function countryName(code: string) {
  if (!code) return "Unknown";
  try {
    regionNames ??= new Intl.DisplayNames(["en"], { type: "region" });
    return regionNames.of(code) || code;
  } catch {
    return code;
  }
}
const flag = (code: string) => (/^[A-Z]{2}$/.test(code) ? String.fromCodePoint(...[...code].map((c) => 0x1f1a5 + c.charCodeAt(0))) : "🌐");
const when = (d: string) => new Date(d).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

function download(name: string, rows: (string | number)[][]) {
  const body = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([body], { type: "text/csv" }));
  a.download = name;
  a.click();
}

function Stat({ label, value, icon: Icon, tone, hint }: { label: string; value: ReactNode; icon: typeof Eye; tone: string; hint?: string }) {
  return (
    <div className={`${card} flex items-center gap-4 p-5`}>
      <span className="grid size-12 shrink-0 place-items-center rounded-xl" style={{ background: tone }}><Icon size={22} /></span>
      <div className="min-w-0">
        <p className="text-xs font-extrabold tracking-wide text-[#10201f]/55 uppercase">{label}</p>
        <p className="font-display text-3xl leading-tight">{value}</p>
        {hint && <p className="text-xs font-semibold text-[#10201f]/55">{hint}</p>}
      </div>
    </div>
  );
}

function BarList({ title, rows, by = "visitors", label = (n: string) => n, empty }: { title: string; rows: Row[]; by?: "visitors" | "views"; label?: (n: string) => ReactNode; empty: string }) {
  const max = Math.max(1, ...rows.map((r) => r[by]));
  return (
    <div className={`${card} p-5`}>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg">{title}</h3>
        <span className="text-xs font-extrabold tracking-wide text-[#10201f]/50 uppercase">{by === "visitors" ? "Visitors" : "Views"}</span>
      </div>
      {!rows.length ? (
        <p className="py-4 text-sm font-semibold text-[#10201f]/55">{empty}</p>
      ) : (
        <ul className="grid gap-1.5">
          {rows.map((r) => (
            <li key={r.name} className="relative overflow-hidden rounded-lg px-3 py-2 text-sm">
              <span className="absolute inset-y-0 left-0 rounded-lg bg-[#7a5af5]/12" style={{ width: `${(r[by] / max) * 100}%` }} aria-hidden="true" />
              <span className="relative flex items-center justify-between gap-3">
                <span className="min-w-0 truncate font-bold">{label(r.name)}</span>
                <span className="shrink-0 font-extrabold tabular-nums">{r[by]}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DayChart({ stats }: { stats: Stats }) {
  const days = useMemo(() => {
    const map = new Map(stats.byDay.map((d) => [d.day, d]));
    const out: { day: string; label: string; views: number; visitors: number }[] = [];
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    for (let i = stats.days - 1; i >= 0; i--) {
      const d = new Date(start);
      d.setDate(start.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const hit = map.get(key);
      out.push({ day: key, label: d.toLocaleDateString([], { month: "short", day: "numeric" }), views: hit?.views ?? 0, visitors: hit?.visitors ?? 0 });
    }
    return out;
  }, [stats]);
  const max = Math.max(1, ...days.map((d) => d.visitors));
  const every = days.length > 31 ? 14 : days.length > 8 ? 5 : 1;
  return (
    <div className={`${card} p-5`}>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg">Visitors per day</h3>
        <span className="text-xs font-semibold text-[#10201f]/55">Hover a bar for details</span>
      </div>
      <div className="flex h-44 items-end gap-[3px]" role="img" aria-label={`Visitors per day for the last ${stats.days} days`}>
        {days.map((d) => (
          <div key={d.day} title={`${d.label}: ${d.visitors} visitors, ${d.views} page views`} className="group flex h-full flex-1 flex-col justify-end">
            <div className="w-full rounded-t-md bg-[#7a5af5] transition group-hover:bg-[#ff6b4a]" style={{ height: `${Math.max(d.visitors ? 4 : 1, (d.visitors / max) * 100)}%`, opacity: d.visitors ? 1 : 0.25 }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-[3px] text-[0.65rem] font-bold text-[#10201f]/50">
        {days.map((d, i) => <span key={d.day} className="flex-1 truncate text-center">{i % every === 0 || i === days.length - 1 ? d.label : ""}</span>)}
      </div>
    </div>
  );
}

export function VisitorsPanel() {
  const [days, setDays] = useState(7);
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch(`/api/admin/visitors?days=${days}&tz=${new Date().getTimezoneOffset()}`, { cache: "no-store" });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Could not load visitor statistics.");
      setStats(d);
      setError("");
    } catch (x) {
      setError(x instanceof Error ? x.message : "Could not load visitor statistics.");
    } finally {
      setLoading(false);
    }
  }, [days]);

  useEffect(() => { load(); }, [load]);

  const rangeLabel = RANGES.find((r) => r.days === days)?.label ?? `${days} days`;

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-xl border border-[#10201f]/20 bg-white p-1" role="group" aria-label="Date range">
          {RANGES.map((r) => (
            <button key={r.days} onClick={() => setDays(r.days)} aria-pressed={days === r.days} className={`min-h-9 cursor-pointer rounded-lg px-3 text-sm font-bold transition ${days === r.days ? "bg-[#10201f] text-white" : "text-[#10201f]/70 hover:bg-[#10201f]/5"}`}>
              {r.label}
            </button>
          ))}
        </div>
        <button onClick={load} className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#10201f]/20 bg-white px-3 text-sm font-bold">
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
        {stats && (
          <button
            onClick={() => download(`visits-${rangeLabel.replace(/\s/g, "-").toLowerCase()}.csv`, [["Time", "Page", "Came from", "Country", "City", "Device", "Browser", "System"], ...stats.recent.map((v) => [when(v.at), v.path, v.source, countryName(v.country), v.city, v.device, v.browser, v.os])])}
            className="ml-auto inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#10201f]/20 bg-white px-3 text-sm font-bold"
          >
            <Download size={15} /> Export CSV
          </button>
        )}
      </div>

      {error && <p role="alert" className="rounded-2xl border border-[#c2410c]/30 bg-[#fff1e8] p-4 text-sm font-semibold text-[#9a3412]">{error}</p>}

      {stats && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label="Visitors today" value={stats.today.visitors} icon={Users} tone="#d9f99d" hint={`${stats.today.views} page views`} />
            <Stat label={`Visitors · ${rangeLabel}`} value={stats.total.visitors} icon={Users} tone="#e9e3ff" hint="Unique people (counted per day)" />
            <Stat label={`Page views · ${rangeLabel}`} value={stats.total.views} icon={Eye} tone="#fdeeb4" hint={stats.total.visitors ? `${(stats.total.views / stats.total.visitors).toFixed(1)} pages per visitor` : undefined} />
            <Stat label="Active now" value={stats.active} icon={Activity} tone="#ffd9cc" hint="In the last 30 minutes" />
          </div>

          {stats.days > 1 && <DayChart stats={stats} />}

          <div className="grid gap-6 lg:grid-cols-2">
            <BarList
              title="Top pages"
              rows={stats.pages}
              by="views"
              label={(p) => <a href={p} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">{p === "/" ? "Home page" : p}</a>}
              empty="No page views yet in this period."
            />
            <BarList title="Where visitors came from" rows={stats.sources} empty="No visits yet in this period." />
            <BarList title="Countries" rows={stats.countries} label={(c) => <>{flag(c)} {countryName(c)}</>} empty="No country data yet. It appears once the live site receives visits." />
            <div className="grid gap-6">
              <BarList title="Devices" rows={stats.devices} empty="No visits yet in this period." />
              <BarList title="Browsers" rows={stats.browsers} empty="No visits yet in this period." />
            </div>
          </div>

          <div className={`${card} overflow-x-auto`}>
            <div className="flex items-center gap-2 px-5 pt-5">
              <MonitorSmartphone size={18} />
              <h3 className="font-display text-lg">Recent visits</h3>
              <span className="ml-auto text-xs font-semibold text-[#10201f]/55">Latest {stats.recent.length} · anonymous, no names or IP addresses</span>
            </div>
            {!stats.recent.length ? (
              <div className="grid place-items-center px-6 py-14 text-center">
                <span className="mb-3 grid size-14 place-items-center rounded-2xl bg-[#fdeeb4]"><Globe2 size={26} /></span>
                <p className="font-display text-xl">No visits yet</p>
                <p className="mt-1 max-w-[380px] text-sm font-semibold text-[#10201f]/60">Visits to the live website appear here within seconds. Visits from your own computer while testing (localhost) are not counted.</p>
              </div>
            ) : (
              <table className="mt-3 w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#fdf8ee] text-xs tracking-wide uppercase">
                  <tr>{["Time", "Page", "Came from", "Location", "Device", "Browser"].map((h) => <th key={h} className="px-4 py-3 font-extrabold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {stats.recent.map((v, i) => (
                    <tr key={`${v.at}-${i}`} className="border-t border-[#10201f]/10">
                      <td className="px-4 py-3 whitespace-nowrap">{when(v.at)}</td>
                      <td className="max-w-[260px] truncate px-4 py-3 font-bold">{v.path === "/" ? "Home page" : v.path}</td>
                      <td className="px-4 py-3">{v.source}</td>
                      <td className="px-4 py-3">{v.country ? `${flag(v.country)} ${v.city ? `${v.city}, ` : ""}${countryName(v.country)}` : "Unknown"}</td>
                      <td className="px-4 py-3">{v.device}{v.os && v.os !== "Other" ? ` · ${v.os}` : ""}</td>
                      <td className="px-4 py-3">{v.browser}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}

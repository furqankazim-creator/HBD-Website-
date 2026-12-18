import type { Document } from "mongodb";
import { getDb } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";

export const dynamic = "force-dynamic";

const DAY = 864e5;

/** Visitor statistics for the admin Visitors tab. ?days=1|7|30|90 and ?tz=<minutes from Date.getTimezoneOffset()>. */
export const GET = handler(async (req) => {
  await requireAdmin();
  const u = new URL(req.url);
  const days = [1, 7, 30, 90].includes(Number(u.searchParams.get("days"))) ? Number(u.searchParams.get("days")) : 7;
  const off = Math.max(-840, Math.min(840, Math.round(Number(u.searchParams.get("tz")) || 0)));
  const timezone = `${off <= 0 ? "+" : "-"}${String(Math.floor(Math.abs(off) / 60)).padStart(2, "0")}:${String(Math.abs(off) % 60).padStart(2, "0")}`;

  const now = Date.now();
  const todayStart = new Date(Math.floor((now - off * 6e4) / DAY) * DAY + off * 6e4);
  const since = new Date(todayStart.getTime() - (days - 1) * DAY);

  const uniq = (field: string, limit = 10): Document[] => [
    ...(field === "source" ? [{ $match: { source: { $ne: "Internal" } } }] : field === "country" ? [{ $match: { country: { $ne: "" } } }] : []),
    { $group: { _id: `$${field}`, views: { $sum: 1 }, visitors: { $addToSet: "$v" } } },
    { $project: { _id: 0, name: "$_id", views: 1, visitors: { $size: "$visitors" } } },
    { $sort: { visitors: -1, views: -1 } },
    { $limit: limit },
  ];

  const col = (await getDb()).collection("visits");
  const [r] = await col
    .aggregate([
      { $match: { at: { $gte: since } } },
      {
        $facet: {
          total: [{ $group: { _id: null, views: { $sum: 1 }, visitors: { $addToSet: "$v" } } }, { $project: { _id: 0, views: 1, visitors: { $size: "$visitors" } } }],
          today: [{ $match: { at: { $gte: todayStart } } }, { $group: { _id: null, views: { $sum: 1 }, visitors: { $addToSet: "$v" } } }, { $project: { _id: 0, views: 1, visitors: { $size: "$visitors" } } }],
          active: [{ $match: { at: { $gte: new Date(now - 30 * 6e4) } } }, { $group: { _id: "$v" } }, { $count: "n" }],
          byDay: [
            { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$at", timezone } }, views: { $sum: 1 }, visitors: { $addToSet: "$v" } } },
            { $project: { _id: 0, day: "$_id", views: 1, visitors: { $size: "$visitors" } } },
            { $sort: { day: 1 } },
          ],
          pages: [{ $group: { _id: "$path", views: { $sum: 1 }, visitors: { $addToSet: "$v" } } }, { $project: { _id: 0, name: "$_id", views: 1, visitors: { $size: "$visitors" } } }, { $sort: { views: -1 } }, { $limit: 15 }],
          sources: uniq("source"),
          countries: uniq("country"),
          devices: uniq("device", 5),
          browsers: uniq("browser", 8),
          recent: [{ $sort: { at: -1 } }, { $limit: 200 }, { $project: { _id: 0, at: 1, path: 1, source: 1, country: 1, city: 1, device: 1, browser: 1, os: 1 } }],
        },
      },
    ])
    .toArray();

  return ok({
    days,
    since: since.toISOString(),
    timezone,
    total: r?.total[0] ?? { views: 0, visitors: 0 },
    today: r?.today[0] ?? { views: 0, visitors: 0 },
    active: r?.active[0]?.n ?? 0,
    byDay: r?.byDay ?? [],
    pages: r?.pages ?? [],
    sources: r?.sources ?? [],
    countries: r?.countries ?? [],
    devices: r?.devices ?? [],
    browsers: r?.browsers ?? [],
    recent: r?.recent ?? [],
  });
});

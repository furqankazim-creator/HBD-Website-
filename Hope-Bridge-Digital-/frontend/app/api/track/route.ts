import { dbConfigured, getDb } from "@/lib/server/db";
import { body, handler, ok, rateLimit, str } from "@/lib/server/http";
import { browserOf, deviceOf, isBot, osOf, placeOf, sourceOf, visitorCode } from "@/lib/server/visits";

// Records one anonymous page view. Called by <VisitTracker /> on public pages.
export const POST = handler(async (req) => {
  if (!dbConfigured()) return ok();
  const ua = str(req.headers.get("user-agent"), 400);
  if (isBot(ua)) return ok();
  rateLimit(req, "track", 120);

  const b = await body(req);
  const path = str(b.path, 300);
  if (!path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api")) return ok();

  const ownHost = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").split(":")[0];
  const ip = (req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "").split(",")[0].trim();
  const now = new Date();
  const { country, city } = placeOf(req.headers);

  await (await getDb()).collection("visits").insertOne({
    at: now,
    path,
    source: sourceOf(str(b.ref, 500), str(b.q, 300), ownHost),
    country,
    city,
    device: deviceOf(ua),
    browser: browserOf(ua),
    os: osOf(ua),
    v: visitorCode(ip, ua, now.toISOString().slice(0, 10)),
  });
  return ok({ ok: true }, 201);
});

import { createHash } from "node:crypto";

// Anonymous visit statistics: no cookies, no stored IP addresses.
// Unique visitors are counted with a one-way code made from the connection details and the date,
// so the same person gets a new code every day and cannot be followed across days.

const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python|node-fetch|axios|vercel-screenshot/i;

export const isBot = (ua: string) => !ua || BOTS.test(ua);

export function deviceOf(ua: string) {
  if (/iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(ua)) return "Tablet";
  if (/Mobi|iPhone|iPod|Android|BlackBerry|Opera Mini|IEMobile/i.test(ua)) return "Phone";
  return "Computer";
}

export function browserOf(ua: string) {
  if (/Edg\//.test(ua)) return "Edge";
  if (/OPR\/|Opera/.test(ua)) return "Opera";
  if (/SamsungBrowser/.test(ua)) return "Samsung Internet";
  if (/FBAN|FBAV|Instagram/.test(ua)) return "In-app (Facebook/Instagram)";
  if (/Firefox|FxiOS/.test(ua)) return "Firefox";
  if (/Chrome|CriOS/.test(ua)) return "Chrome";
  if (/Safari/.test(ua)) return "Safari";
  return "Other";
}

export function osOf(ua: string) {
  if (/Windows/.test(ua)) return "Windows";
  if (/Android/.test(ua)) return "Android";
  if (/iPhone|iPad|iPod/.test(ua)) return "iOS";
  if (/Mac OS X|Macintosh/.test(ua)) return "macOS";
  if (/CrOS/.test(ua)) return "ChromeOS";
  if (/Linux/.test(ua)) return "Linux";
  return "Other";
}

const SOURCES: [RegExp, string][] = [
  [/(^|\.)google\./, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo"],
  [/(^|\.)yahoo\./, "Yahoo"],
  [/(^|\.)yandex\./, "Yandex"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "Facebook"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)(t\.co|twitter\.com|x\.com)$/, "X (Twitter)"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "LinkedIn"],
  [/(^|\.)pinterest\./, "Pinterest"],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, "WhatsApp"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube"],
  [/(^|\.)reddit\.com$/, "Reddit"],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
];

/** Where a visit came from: a search engine or social site, another website, an internal click, or Direct. */
export function sourceOf(ref: string, search: string, ownHost: string) {
  const utm = new URLSearchParams(search).get("utm_source")?.trim().slice(0, 40);
  if (utm) return utm.charAt(0).toUpperCase() + utm.slice(1);
  if (!ref) return "Direct";
  let host = "";
  try {
    host = new URL(ref).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "Direct";
  }
  if (!host) return "Direct";
  if (host === ownHost.replace(/^www\./, "").toLowerCase()) return "Internal";
  return SOURCES.find(([re]) => re.test(host))?.[1] ?? host;
}

export function visitorCode(ip: string, ua: string, day: string) {
  const salt = process.env.AUTH_SECRET || "hope-bridge-visits";
  return createHash("sha256").update(`${salt}|${day}|${ip}|${ua}`).digest("base64url").slice(0, 16);
}

/** Country and city from the hosting provider's location headers (Vercel or Cloudflare), when available. */
export function placeOf(h: Headers) {
  const country = (h.get("x-vercel-ip-country") || h.get("cf-ipcountry") || "").toUpperCase().slice(0, 2);
  let city = h.get("x-vercel-ip-city") || h.get("cf-ipcity") || "";
  try {
    city = decodeURIComponent(city);
  } catch {}
  return { country: country === "XX" || country === "T1" ? "" : country, city: city.slice(0, 80) };
}

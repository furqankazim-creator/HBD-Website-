"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const LOCAL = /^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)|\.local$/;

/** Sends one anonymous page view to /api/track for each public page opened. No cookies, nothing stored on the device. */
export function VisitTracker() {
  const path = usePathname();
  const firstView = useRef(true);

  useEffect(() => {
    if (!path || path.startsWith("/admin") || LOCAL.test(location.hostname)) return;
    // Only the first page of a visit carries the outside referrer; later clicks inside the site count as internal.
    const ref = firstView.current ? document.referrer : location.origin;
    firstView.current = false;
    const data = JSON.stringify({ path, ref, q: location.search });
    const sent = navigator.sendBeacon?.("/api/track", new Blob([data], { type: "application/json" }));
    if (!sent) fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: data, keepalive: true }).catch(() => {});
  }, [path]);

  return null;
}

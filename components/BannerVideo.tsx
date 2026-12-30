"use client";

import { useEffect, useState } from "react";

/**
 * Decorative homepage video. It is omitted from the first HTML response so
 * phones never download the 1.7 MB file, and desktops start it after load.
 */
export default function BannerVideo({ src, poster }: { src: string; poster: string }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 780px)");
    if (motion.matches || narrow.matches) return;

    let idleId = 0;
    let timeoutId = 0;
    const start = () => setReady(true);

    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(start, { timeout: 2000 });
      } else {
        timeoutId = window.setTimeout(start, 1);
      }
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  if (!ready) return null;

  return (
    <video
      className="page-banner-video"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

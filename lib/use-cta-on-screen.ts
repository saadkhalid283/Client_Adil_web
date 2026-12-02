"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * True while any `[data-call]` button group is on screen, so the fixed call and
 * WhatsApp buttons never duplicate buttons the visitor can already see.
 * Starts true to avoid a flash on load, and re-scans on every route change.
 */
export function useCtaOnScreen(): boolean {
  const pathname = usePathname();
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    let observer: IntersectionObserver | null = null;

    const scan = () => {
      observer?.disconnect();
      visible.clear();
      const targets = document.querySelectorAll("[data-call]");
      if (targets.length === 0) {
        setOnScreen(false);
        return;
      }
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          }
          setOnScreen(visible.size > 0);
        },
        // the top 64px sit behind the header, so buttons there no longer count as visible
        { rootMargin: "-64px 0px 0px 0px" },
      );
      targets.forEach((el) => observer?.observe(el));
    };

    scan();
    const t = window.setTimeout(scan, 0);
    window.addEventListener("load", scan);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", scan);
      observer?.disconnect();
    };
  }, [pathname]);

  return onScreen;
}

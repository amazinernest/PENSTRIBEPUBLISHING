"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
/** One observer for the whole site: reveals, counters and in-view flags. Content is fully visible without it. */
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    (window as unknown as { __ready?: boolean }).__ready = true;
    document.querySelectorAll("[data-year]").forEach((e) => { e.textContent = String(new Date().getFullYear()); });
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = (el: HTMLElement) => {
      const to = Number(el.dataset.count); if (calm || !to) return;
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1400); el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement; el.classList.add("in"); if (el.dataset.count) count(el); io.unobserve(el);
    }), { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    document.querySelectorAll<HTMLElement>("[data-reveal],[data-count],[data-inview]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}

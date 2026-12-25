"use client";

import { useEffect } from "react";

/**
 * Opens the spread the reader is looking at, folds the others and marks the matching chapter link.
 * The scenes are server-rendered, so this only toggles attributes on them.
 */
export function StoryMotion() {
  useEffect(() => {
    const spreads = [...document.querySelectorAll<HTMLElement>("[data-spread]")];
    const links = [...document.querySelectorAll<HTMLElement>("[data-chapter-link]")];
    const visible = new Map<Element, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target, entry.intersectionRatio);
        // Spreads slide over each other, so the last one in view is the one on top.
        const current = spreads.findLast((spread) => (visible.get(spread) ?? 0) >= 0.4);
        for (const spread of spreads) spread.toggleAttribute("data-open", spread === current);
        for (const link of links) {
          if (link.dataset.chapterLink === current?.dataset.spread) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        }
      },
      { threshold: [0, 0.4, 0.8] },
    );
    for (const spread of spreads) observer.observe(spread);

    const canHover = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;
    let frame = 0;
    const handlePointer = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const open = document.querySelector<HTMLElement>("[data-spread][data-open]");
        open?.style.setProperty("--lean", (event.clientX / innerWidth - 0.5).toFixed(3));
      });
    };
    if (canHover) addEventListener("pointermove", handlePointer, { passive: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", handlePointer);
    };
  }, []);

  return null;
}

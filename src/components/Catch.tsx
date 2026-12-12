"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, toast } from "@/lib/eggs";

/**
 * The catch: scroll fast down the CV and one falling man drops into the open hand at the bottom.
 * Expects a falling sticker with data-faller and a hand with data-hand inside the same wall.
 */
export default function Catch({ children }: { children: React.ReactNode }) {
  const wall = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = wall.current!;
    const faller = root.querySelector<HTMLElement>("[data-faller]");
    const hand = root.querySelector<HTMLElement>("[data-hand]");
    if (!faller || !hand) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let done = false;
    const onScroll = () => {
      const now = performance.now();
      const v = (window.scrollY - lastY) / Math.max(1, now - lastT);
      lastY = window.scrollY;
      lastT = now;
      if (done || v < 3) return;
      done = true;
      const f = faller.getBoundingClientRect();
      const h = hand.getBoundingClientRect();
      const dx = h.left + h.width * 0.42 - (f.left + f.width / 2);
      const dy = h.top + h.height * 0.1 - (f.top + f.height * 0.8);
      faller.style.transition = "translate 1100ms cubic-bezier(0.5, 0, 0.75, 0), transform 1100ms ease-in";
      faller.style.translate = `${dx}px ${dy}px`;
      faller.style.transform = "rotate(160deg)";
      window.setTimeout(() => {
        faller.style.transition = "transform 300ms cubic-bezier(0.2, 0.7, 0.2, 1)";
        faller.style.transform = "rotate(176deg)";
        toast("Caught him.");
      }, 1150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={wall} className="cv-wall">
      {children}
    </div>
  );
}

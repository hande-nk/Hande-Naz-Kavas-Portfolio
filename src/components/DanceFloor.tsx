"use client";

import { useEffect, useRef, useState } from "react";
import Sticker from "./Sticker";
import { prefersReducedMotion } from "@/lib/eggs";

type Dancer = { src: string; width: number; left?: string; right?: string };

/** The zigzag floor. Stay still for ten seconds while it is on screen and the dancers dance. */
export default function DanceFloor({ dancers }: { dancers: Dancer[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [dancing, setDancing] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current!;
    let visible = false;
    let t: number | undefined;
    const arm = () => {
      window.clearTimeout(t);
      setDancing(false);
      if (visible) t = window.setTimeout(() => setDancing(true), 10000);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      arm();
    });
    io.observe(el);
    const evs = ["pointermove", "keydown", "scroll", "touchstart"] as const;
    evs.forEach((ev) => window.addEventListener(ev, arm, { passive: true }));
    return () => {
      io.disconnect();
      window.clearTimeout(t);
      evs.forEach((ev) => window.removeEventListener(ev, arm));
    };
  }, []);

  return (
    <div ref={ref} className={`floor${dancing ? " dancing" : ""}`}>
      {dancers.map((d) => (
        <Sticker key={d.src} src={d.src} width={d.width} className="dancer" style={{ left: d.left, right: d.right }} />
      ))}
      <svg className="zigzag" aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <pattern id="zig" width="80" height="60" patternUnits="userSpaceOnUse">
            <rect width="80" height="60" fill="#0d0e12" />
            <path d="M0 0 L40 30 L80 0 L80 30 L40 60 L0 30 Z" fill="#eeeeec" />
          </pattern>
          <pattern id="zig-sm" width="48" height="36" patternUnits="userSpaceOnUse">
            <rect width="48" height="36" fill="#0d0e12" />
            <path d="M0 0 L24 18 L48 0 L48 18 L24 36 L0 18 Z" fill="#eeeeec" />
          </pattern>
        </defs>
        <rect className="zig-lg" width="100%" height="100%" fill="url(#zig)" />
        <rect className="zig-sm" width="100%" height="100%" fill="url(#zig-sm)" />
      </svg>
    </div>
  );
}

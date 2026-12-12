"use client";

import { useEffect, useRef, useState } from "react";
import { openSnake } from "@/lib/eggs";

/**
 * Site-wide eggs: type "snake" anywhere to play, a note for engineers in the console,
 * and the little toast that reports finds.
 */
export default function Eggs({ icon }: { icon: string }) {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
      typed = (typed + e.key.toLowerCase()).slice(-5);
      if (typed === "snake") {
        typed = "";
        openSnake();
      }
    };
    window.addEventListener("keydown", onKey);

    const w = window as unknown as { __hnkNote?: boolean };
    if (!w.__hnkNote) {
      w.__hnkNote = true;
      console.log(
        "%cHi, engineer.%c\nThis site is Next.js and TypeScript. Every person on it is a plain <img> you can drag.\nSource: https://github.com/hande-nk/Hande-Naz-Kavas-Portfolio\nType \"snake\" anywhere on the page.",
        "font: 700 16px Georgia, serif; color: #5ed3ae",
        "font: 13px monospace; color: inherit",
      );
    }

    const onToast = (e: Event) => {
      setMsg((e as CustomEvent).detail as string);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setMsg(null), 2400);
    };
    window.addEventListener("hnk:toast", onToast);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hnk:toast", onToast);
    };
  }, []);

  return (
    <div className={`toast${msg ? " show" : ""}`} role="status" aria-live="polite">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" width={18} height={18} />
      <span>{msg}</span>
    </div>
  );
}

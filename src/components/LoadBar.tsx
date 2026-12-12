"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/** A 2px red bar across the top while the next page loads. */
export default function LoadBar() {
  const path = usePathname();
  const [w, setW] = useState(0);
  const [on, setOn] = useState(false);
  const first = useRef(true);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      clear();
      setOn(true);
      setW(20);
      timers.current.push(window.setTimeout(() => setW(60), 150), window.setTimeout(() => setW(85), 900));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    clear();
    timers.current.push(
      window.setTimeout(() => setW(100), 0),
      window.setTimeout(() => setOn(false), 250),
      window.setTimeout(() => setW(0), 500),
    );
  }, [path]);

  return <div className="loadbar" aria-hidden="true" style={{ width: `${w}%`, opacity: on ? 1 : 0 }} />;
}

"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Props = { pdf: string; cvHref: string; label?: string; className?: string; printFallback?: boolean };

/**
 * Downloads the resume PDF with a filling bar while it loads, then says "Downloaded".
 * If no PDF has been added yet, it opens the CV page (or prints it, when already there).
 */
export default function ResumeButton({ pdf, cvHref, label = "Download resume", className = "btn btn-primary", printFallback }: Props) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [pct, setPct] = useState(0);
  const busy = useRef(false);
  const path = usePathname() || "";

  const fallback = () => {
    if (printFallback || /\/(cv|resume)(\/|$)/.test(path)) window.print();
    else window.location.href = cvHref;
  };

  const onClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setState("loading");
    setPct(8);
    try {
      const res = await fetch(pdf);
      const type = res.headers.get("content-type") || "";
      if (!res.ok || !type.includes("pdf") || !res.body) throw new Error("no pdf");
      const total = Number(res.headers.get("content-length")) || 0;
      const reader = res.body.getReader();
      const chunks: Uint8Array[] = [];
      let got = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        got += value.length;
        setPct(total ? Math.min(98, Math.round((got / total) * 100)) : Math.min(90, 8 + chunks.length * 6));
      }
      const url = URL.createObjectURL(new Blob(chunks as BlobPart[], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "Hande-Naz-Kavas-Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      setPct(100);
      setState("done");
      window.setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("idle");
      fallback();
    } finally {
      busy.current = false;
    }
  };

  return (
    <a
      href={pdf}
      onClick={onClick}
      className={`${className}${state === "loading" ? " is-loading" : ""}`}
      aria-busy={state === "loading"}
    >
      {state === "loading" && <span className="fill" style={{ width: `${pct}%` }} aria-hidden="true" />}
      {state === "done" && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ position: "relative" }}>
          <path d="M2 8.5l4 4 8-9" />
        </svg>
      )}
      <span>{state === "loading" ? "Preparing PDF" : state === "done" ? "Downloaded" : label}</span>
    </a>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/eggs";

/** A muted clip that plays by itself, unless the visitor asked for less motion. */
export default function LoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!prefersReducedMotion()) ref.current?.play().catch(() => {}); // the controls are there if autoplay is blocked
  }, []);
  return <video ref={ref} className="t-photo" src={src} poster={poster} aria-label={label} width={720} height={540} controls loop muted playsInline preload="metadata" />;
}

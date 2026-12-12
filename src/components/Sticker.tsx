"use client";

import { useRef } from "react";

type Props = {
  src: string;
  width: number | string;
  style?: React.CSSProperties;
  rotate?: number;
  alt?: string;
  className?: string;
};

/**
 * A cut-out person. Drag it anywhere; double-click and it walks back home.
 * Decorative: hidden from screen readers unless it carries alt text.
 */
export default function Sticker({ src, width, style, rotate = 0, alt = "", className = "" }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; id: number; z: number } | null>(null);
  const offset = useRef({ x: 0, y: 0 });

  const apply = () => {
    const el = ref.current;
    if (el) el.style.translate = `${offset.current.x}px ${offset.current.y}px`;
  };

  const onDown = (e: React.PointerEvent<HTMLImageElement>) => {
    if (e.button !== 0) return;
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    // stickers on small screens are zoomed out; move them at the pointer's speed
    const z = parseFloat(getComputedStyle(el).zoom) || 1;
    drag.current = { x: e.clientX, y: e.clientY, ox: offset.current.x, oy: offset.current.y, id: e.pointerId, z };
    el.classList.remove("returning");
    el.classList.add("dragging");
  };
  const onMove = (e: React.PointerEvent<HTMLImageElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    offset.current = { x: d.ox + (e.clientX - d.x) / d.z, y: d.oy + (e.clientY - d.y) / d.z };
    apply();
  };
  const onUp = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!drag.current) return;
    drag.current = null;
    e.currentTarget.classList.remove("dragging");
  };
  const goHome = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("returning");
    offset.current = { x: 0, y: 0 };
    apply();
  };

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      draggable={false}
      data-person=""
      className={`sticker ${className}`}
      style={{ width, ...style, ["--t" as string]: `rotate(${rotate}deg)` }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onDoubleClick={goHome}
      loading="lazy"
      decoding="async"
    />
  );
}

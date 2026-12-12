"use client";

import { useEffect, useRef, useState } from "react";
import type { HiddenId } from "@/content/site";
import { findPerson, readFound, toast, HUNT_TOTAL } from "@/lib/eggs";

type Props = { id: HiddenId; src: string; width: number; style?: React.CSSProperties; rotate?: number };

/** One of the nine tiny people hiding on the site. Click to find them. */
export default function Hidden({ id, src, width, style, rotate = 0 }: Props) {
  const [found, setFound] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setFound(readFound().includes(id));
  }, [id]);

  const onClick = () => {
    const { count, isNew } = findPerson(id);
    setFound(true);
    const el = ref.current;
    if (el) {
      el.classList.remove("found");
      void el.offsetWidth; // restart the hop
      el.classList.add("found");
    }
    if (isNew) toast(count === HUNT_TOTAL ? "All nine found. Snake is yours." : `You found ${count} of ${HUNT_TOTAL} people`);
    else toast(`Already found. ${count} of ${HUNT_TOTAL}`);
  };

  return (
    <button
      type="button"
      ref={ref}
      className="hidden-person"
      style={{ width, ...style }}
      onClick={onClick}
      aria-label={found ? "A hidden person you already found" : "A hidden person"}
      data-person=""
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" draggable={false} style={{ transform: `rotate(${rotate}deg)` }} />
    </button>
  );
}

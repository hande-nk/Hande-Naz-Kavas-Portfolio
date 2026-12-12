"use client";

import { useSyncExternalStore } from "react";
import { HUNT_TOTAL, openSnake, readFound } from "@/lib/eggs";

const subscribe = (cb: () => void) => {
  window.addEventListener("hnk:found", cb);
  return () => window.removeEventListener("hnk:found", cb);
};

/** "People found: n of 9" in the footer. Finding all nine opens Snake. */
export default function HuntCounter({ icon }: { icon: string }) {
  const count = useSyncExternalStore(subscribe, () => readFound().length, () => 0);
  return (
    <p className="hunt" aria-live="polite">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" width={16} height={16} />
      <span>
        People found: {count} of {HUNT_TOTAL}
      </span>
      {count === HUNT_TOTAL && (
        <button type="button" onClick={openSnake}>
          Play snake
        </button>
      )}
    </p>
  );
}

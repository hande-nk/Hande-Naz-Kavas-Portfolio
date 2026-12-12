"use client";

import { useEffect, useState } from "react";

const CITIES = [
  { name: "Boston", tz: "America/New_York" },
  { name: "Istanbul", tz: "Europe/Istanbul" },
];

const fmt = (tz: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(new Date());

/** Boston and Istanbul, because Hande lives in both. Filled in on the client to avoid a stale server time. */
export default function Clocks() {
  const [times, setTimes] = useState<string[] | null>(null);
  useEffect(() => {
    const tick = () => setTimes(CITIES.map((c) => fmt(c.tz)));
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className="clocks" aria-label="Local time in Boston and Istanbul">
      {CITIES.map((c, i) => (
        <span key={c.name}>
          {c.name} {times ? times[i] : "--:--"}
        </span>
      ))}
    </p>
  );
}

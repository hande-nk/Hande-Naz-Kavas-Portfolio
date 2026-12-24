"use client";

import { useState } from "react";

// Example scores. The formula is the one in Plate's src/core/matcher.ts.
const DISHES = [
  { name: "Three Cheese Melt", photo: 0.48, logged: 1 },
  { name: "Egg & Cheese Croissant", photo: 0.4, logged: 8 },
  { name: "Rice Krispies Treat", photo: 0.12, logged: 0 },
];
const TOTAL = DISHES.reduce((s, d) => s + d.logged + 1, 0); // add-one smoothing

/** Slide alpha and watch past meals change which dish wins. */
export default function MatchDemo() {
  const [alpha, setAlpha] = useState(0.5);
  const raw = DISHES.map((d) => d.photo * ((d.logged + 1) / TOTAL) ** alpha);
  const sum = raw.reduce((s, x) => s + x, 0);
  const top = Math.max(...raw);
  return (
    <div className="t-demo">
      <h3>How much should history count?</h3>
      <p>Example scores. The formula is the one in the app, where alpha is 0.5.</p>
      <ul>
        {DISHES.map((d, i) => {
          const pct = `${Math.round((raw[i] / sum) * 100)}%`;
          return (
            <li key={d.name} className={raw[i] === top ? "top" : undefined}>
              <p className="row">
                <b>{d.name}</b>
                <b>{pct}</b>
              </p>
              <div className="bar">
                <i style={{ width: pct }} />
              </div>
              <p>
                Logged {d.logged} {d.logged === 1 ? "time" : "times"} before
              </p>
            </li>
          );
        })}
      </ul>
      <label htmlFor="alpha" className="row">
        <span>alpha</span>
        <span>{alpha.toFixed(2)}</span>
      </label>
      <input id="alpha" type="range" min={0} max={1} step={0.05} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} />
      <p className="row">
        <span>Photo only</span>
        <span>Photo and history</span>
      </p>
    </div>
  );
}

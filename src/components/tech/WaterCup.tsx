"use client";

import { useState } from "react";
import { probes } from "@/content/water";

const CUP = 377; // inner height in px
const probeY = (i: number) => 42 + i * 60; // height of each probe above the bottom

/** Drag the water up and the LEDs switch on, with the voltages we measured. */
export default function WaterCup() {
  const [level, setLevel] = useState(48);
  const height = (level / 100) * CUP;
  const wet = probes.filter((_, i) => height >= probeY(i)).length;
  return (
    <div className="t-split even">
      <div>
        <h2 id="try-h" className="t-h2">
          Fill the cup
        </h2>
        <p>Drag the slider to raise the water. Each voltage is the one we measured at that transistor&apos;s gate when its probe was wet.</p>
        <div className="t-cup" style={{ height: CUP + 3 }} aria-hidden="true">
          <div className="water" style={{ height }} />
          {probes.map((p, i) => (
            <p key={p.led} style={{ bottom: probeY(i) - 13 }}>
              <span>Probe {i + 1}</span>
              <i style={{ background: p.color }} />
            </p>
          ))}
        </div>
        <label htmlFor="water">
          Water height, {wet} of {probes.length} probes wet
        </label>
        <input id="water" className="blue" type="range" min={0} max={100} value={level} onChange={(e) => setLevel(Number(e.target.value))} aria-valuetext={`${wet} of ${probes.length} probes wet`} />
      </div>
      <ul className="t-leds">
        {probes
          .map((p, i) => ({ ...p, on: i < wet }))
          .reverse()
          .map((p) => (
            <li key={p.led}>
              <i style={{ borderColor: p.color, background: p.on ? p.color : "transparent" }} />
              <b>{p.led}</b>
              <span>{p.on ? "On" : "Off"}</span>
              <strong>{p.on ? p.volts.toFixed(2) : "0"} V</strong>
            </li>
          ))}
      </ul>
    </div>
  );
}

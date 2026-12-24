import type { Metadata } from "next";
import WaterCup from "@/components/tech/WaterCup";
import { Problems, Specs, TechEnd, TechHero } from "@/components/tech/Tech";
import { probes } from "@/content/water";

export const metadata: Metadata = {
  title: "Water level sensor",
  description: "Five probes, five transistors and five LEDs that show how full a cup is, with no microcontroller. Fill the cup in the browser.",
};

/** One of the five identical stages. */
function Stage() {
  return (
    <svg viewBox="0 0 560 500" role="img" aria-label="One stage: 9 volts feeds the water and the LED. The water connects to the transistor gate, which a 10 kilohm resistor holds down." fill="none" stroke="#f2f3f5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M150 50H400M150 50V95M150 175V290M150 290V320M150 400V440M400 50V80M400 150V185M400 225V262M400 318V440M150 290H345" />
      <path stroke="#7b8cff" strokeWidth="3.5" d="M150 95l-13 7 26 13-26 13 26 13-26 13 26 13-13 8" />
      <path d="M150 320l-13 7 26 13-26 13 26 13-26 13 26 13-13 8M400 80l-12 6 24 12-24 12 24 12-24 12 24 10-12 6" />
      <path stroke="#ff6150" d="M382 188h36l-18 34zM382 224h36M426 196l16-12M432 212l16-12" />
      <path d="M345 264V316M357 262V318M357 270H400M357 310H400M400 262V270M400 310V318" />
      <path d="M130 440h40M138 449h24M145 458h10M380 440h40M388 449h24M395 458h10" />
      <circle cx="150" cy="290" r="4.5" fill="#f2f3f5" />
      <circle cx="150" cy="50" r="4.5" fill="#f2f3f5" />
      <g stroke="none" fill="#f2f3f5" fontSize="17">
        <text x="60" y="56">9 V</text>
        <text x="182" y="142">Water</text>
        <text x="182" y="366">10 kΩ</text>
        <text x="428" y="120">Resistor</text>
        <text x="460" y="212">LED</text>
        <text x="424" y="296">BS170</text>
        <text x="215" y="280">Gate</text>
      </g>
    </svg>
  );
}

/* eslint-disable @next/next/no-img-element */
export default function WaterPage() {
  return (
    <div className="tech">
      <TechHero
        title="Water level sensor"
        lead="Five probes sit at five heights inside a cup. When water reaches a probe it switches on a transistor, and that lights an LED. There is no microcontroller and no code."
        note="I built it with Purvis White IV for EE 20 at Tufts in December 2026. It copies the idea behind sump pumps and the low-water cutoff in a boiler."
        actions={
          <>
            <a href="#try" className="btn btn-primary">Try the sensor</a>
            <a href="#measurements" className="btn btn-secondary">See the measurements</a>
          </>
        }
      >
        <figure>
          <img className="t-photo" src="/projects/water-cup.webp" alt="A paper cup with five taped probes, wired to a breadboard with LEDs" width={1500} height={1125} fetchPriority="high" />
          <figcaption>The cup, the five probes and the breadboard on the bench.</figcaption>
        </figure>
      </TechHero>

      <Specs
        items={[
          ["5", "Water levels detected"],
          ["1.5 cm", "Between probes, about"],
          ["9 V", "Supply"],
          ["10 mA", "Through each LED, by design"],
          ["52 mA", "Total draw with all five on, calculated"],
        ]}
      />

      <section id="try" className="t-section wrap" aria-labelledby="try-h">
        <WaterCup />
      </section>

      <section className="t-section wrap" aria-labelledby="circuit-h">
        <div className="t-split even center">
          <div>
            <h2 id="circuit-h" className="t-h2">Circuit</h2>
            <p>All five stages are the same. The water and a 10 kΩ resistor split the supply voltage, and the middle point drives the gate of a BS170 transistor.</p>
            <p>When the probe is dry, the resistor holds the gate at 0 V and the LED stays off. Without it the gate would float, and the LED could turn on by itself.</p>
            <p>We designed around 3 V, the threshold we read from the datasheet. At 9 V that puts the switching point at 20 kΩ of water.</p>
            <pre className="t-code" tabIndex={0} aria-label="Switching point formula">{"R_trip = 10 kΩ x (9 V / 3 V - 1)\n       = 20 kΩ"}</pre>
          </div>
          <div className="t-circuit">
            <Stage />
          </div>
        </div>
      </section>

      <section id="measurements" className="t-section wrap" aria-labelledby="measurements-h">
        <div className="t-head">
          <h2 id="measurements-h" className="t-h2">Measurements</h2>
          <p>All five LEDs lit, even though four gates sat below 3 V. Our transistors switched on earlier than the value we designed for.</p>
        </div>
        <div className="t-volts">
          <p className="line">3 V design value</p>
          {probes.map((p) => (
            <div key={p.led} style={{ width: `${p.volts * 25}%`, background: p.color }}>
              {p.led}, {p.volts.toFixed(2)} V
            </div>
          ))}
        </div>
        <div className="t-scroll" tabIndex={0} role="group" aria-label="Measurement table">
          <table>
            <thead>
              <tr>
                <th scope="col">Probe</th>
                <th scope="col">Gate voltage</th>
                <th scope="col">Water resistance</th>
                <th scope="col">Current through water</th>
                <th scope="col">LED</th>
              </tr>
            </thead>
            <tbody>
              {probes.map((p, i) => (
                <tr key={p.led}>
                  <td>{i + 1}, {p.led.toLowerCase()}</td>
                  <td>{p.volts.toFixed(2)} V</td>
                  <td>{p.ohms} kΩ</td>
                  <td>{p.current} mA</td>
                  <td>On</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="t-sub">Supply measured at 8.91 V. Resistance and current are calculated from the gate voltage.</p>
      </section>

      <Problems
        rows={[
          { title: "5 V was too low", what: "The first design ran on 5 V. The water had to drop below 6.7 kΩ to switch a stage, and the LEDs were too dim.", fix: "After several trials we moved to 9 V, which lit every LED and raised the switching point to 20 kΩ." },
          { title: "Higher probes read lower", what: "The gate voltage fell from 3.36 V at the first probe to 2.18 V at the fifth.", fix: "Every stage still switched on, but the fifth has the least room to spare." },
        ]}
        limits={["The switching point depends on the water, since purer water conducts less.", "We measured it in one cup, with one set of transistors."]}
      />

      <section className="t-section last wrap" aria-labelledby="hardware-h">
        <h2 id="hardware-h" className="t-h2">Hardware</h2>
        <div className="t-gallery two">
          <figure>
            <img src="/projects/water-probes.webp" alt="Inside the cup, five wire probes taped at rising heights" width={1000} height={1333} loading="lazy" style={{ objectPosition: "50% 62%" }} />
            <figcaption>Five probes taped at rising heights, with one common wire at the bottom of the cup.</figcaption>
          </figure>
          <figure>
            <img src="/projects/water-measuring.webp" alt="Breadboard with five LEDs and a multimeter probe touching it" width={1300} height={975} loading="lazy" style={{ objectPosition: "80% 50%" }} />
            <figcaption>Measuring the gate voltages by hand.</figcaption>
          </figure>
        </div>
      </section>
      <TechEnd />
    </div>
  );
}

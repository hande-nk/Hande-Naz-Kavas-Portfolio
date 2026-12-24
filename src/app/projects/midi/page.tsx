import type { Metadata } from "next";
import LoopKeyboard from "@/components/tech/LoopKeyboard";
import LoopVideo from "@/components/tech/LoopVideo";
import SystemDiagram from "@/components/tech/SystemDiagram";
import { Facts, Problems, Specs, TechEnd, TechHero } from "@/components/tech/Tech";
import { REPOS } from "@/content/projects";

export const metadata: Metadata = {
  title: "MIDI synthesizer and looper",
  description: "A MIDI synthesizer, a three-minute looper and a VGA display, all in SystemVerilog on one FPGA. Play a copy of it in the browser.",
};

const BITS = Array.from({ length: 33 }, (_, i) => (i < 1 ? "gate" : i < 8 ? "note" : "held"));
const MEMORY = [
  { name: "Block RAM on the chip", bits: 122880, color: "#50545c" },
  { name: "Three-minute recording", bits: 540672, color: "var(--mustard)" },
  { name: "Three SPRAM blocks", bits: 786432, color: "var(--cobalt)" },
];

/* eslint-disable @next/next/no-img-element */
export default function MidiPage() {
  return (
    <div className="tech">
      <TechHero
        title="MIDI synthesizer and looper"
        lead="Press a key and one FPGA makes the note, draws it on a monitor and can loop what you played. There is no processor in the design, only SystemVerilog."
        note="I built the looper. Three classmates built the keyboard input, the display and a five-button version. It was our final project for ES 4 at Tufts in Fall 2026."
        actions={
          <>
            <a href={REPOS.midi} className="btn btn-primary">View the code</a>
            <a href="#play" className="btn btn-secondary">Play it here</a>
          </>
        }
      >
        <figure>
          <LoopVideo src="/projects/midi-loop.mp4" poster="/projects/midi-loop.jpg" label="The finished build in the lab. Note bars fall on the monitor while the loop plays." />
          <figcaption>A take is recorded with the button on the breadboard, then plays back on its own.</figcaption>
        </figure>
      </TechHero>

      <Specs
        items={[
          ["179 s", "Longest loop"],
          ["10.9 ms", "Loop timing resolution"],
          ["51.4 MHz", "Clock reached, 48 needed"],
          ["740", "Logic cells used of 5,280"],
          ["60 Hz", "VGA output at 640 x 480"],
        ]}
      />

      <section id="play" className="t-section wrap" aria-labelledby="play-h">
        <LoopKeyboard />
      </section>

      <section className="t-section wrap" aria-labelledby="system-h">
        <div className="t-head">
          <h2 id="system-h" className="t-h2">System</h2>
          <p>The sound side and the picture side run on different clocks. The set of held keys is the only thing that crosses between them. My module is in blue.</p>
        </div>
        <SystemDiagram />
      </section>

      <section className="t-section wrap" aria-labelledby="looper-h">
        <div className="t-split">
          <div>
            <h2 id="looper-h" className="t-h2">Looper</h2>
            <p>The looper works like a tape machine. The memory is the tape, and a counter moves along it at one fixed speed, so a take always plays back at the tempo it was recorded.</p>
            <p>
              Saving on every clock cycle would fill the memory almost at once. I save one sample every 2<sup>19</sup> cycles instead, which is about 92 times a second.
            </p>
          </div>
          <pre className="t-code wide" tabIndex={0} aria-label="Part of looper.sv">
            {"if (rec && !rec_prev)            "}<i>{"// just pressed"}</i>
            {"\n    sample_counter <= '0;\nelse if (!rec && rec_prev) begin "}<i>{"// just released"}</i>
            {"\n    length <= sample_counter;\n    has_take <= 1'b1;\n    sample_counter <= '0;\nend\nelse if (!rec && at_end)         "}<i>{"// loop around"}</i>
            {"\n    sample_counter <= '0;\nelse                             "}<i>{"// move the tape"}</i>
            {"\n    sample_counter <= sample_counter + 1'b1;"}
          </pre>
        </div>

        <h3 className="t-h3">One sample is 33 bits</h3>
        <p className="t-sub">Eight bits drive the speaker. The other 25 let the monitor redraw every key that was held.</p>
        <div className="t-bits" aria-hidden="true">
          {BITS.map((b, i) => <i key={i} className={b} />)}
        </div>
        <ul className="t-legend">
          <li><i className="gate" />1 bit, sound on or off</li>
          <li><i className="note" />7 bits, note number</li>
          <li><i className="held" />25 bits, held keys</li>
        </ul>

        <h3 className="t-h3">Three minutes did not fit</h3>
        <p className="t-sub">A longer loop broke the build, because the recording was over four times the size of the block RAM. I moved it to the chip&apos;s larger memory, SPRAM, with three blocks side by side to hold each 33-bit sample.</p>
        <dl className="t-memory">
          {MEMORY.map((m) => (
            <div key={m.name}>
              <dt>{m.name}</dt>
              <dd>{m.bits.toLocaleString("en-US")} bits</dd>
              <i aria-hidden="true" style={{ width: `${(m.bits / 786432) * 100}%`, background: m.color }} />
            </div>
          ))}
        </dl>
      </section>

      <Problems
        rows={[
          { title: "The design was too slow", what: "The first MIDI version could only run at 20.43 MHz. One path went from the loop memory through the note lookup to the tone counter in a single cycle.", fix: "We split the path across two cycles with registers. The build in the repo reaches 51.4 MHz." },
          { title: "Two clocks shared data", what: "A key could change exactly as the display read it, which can leave a flip-flop stuck between 0 and 1.", fix: "Each key bit passes through two flip-flops. A key may light one frame late, about 16 ms, which nobody sees." },
          { title: "Two teams had one keyboard", what: "We could not test or demo whenever the other team had it.", fix: "We built a second version with five push buttons, the same looper and the same speaker circuit. It showed us the timing problem early." },
          { title: "It started as a glove", what: "Our proposal was a glove that played notes from muscle signals, which is why the repo is called music-glove.", fix: "We dropped it for buttons and a MIDI keyboard, and put the time into the looper and the display." },
        ]}
        limits={[
          "The speaker plays one note at a time, though the monitor shows them all.",
          "Recording past 179 seconds overwrites the start of the take.",
          "Notes shorter than about 11 ms can be lost.",
          "If you hold one key and release a second, the sound stops instead of returning to the first.",
        ]}
      />

      <section className="t-section wrap" aria-labelledby="hardware-h">
        <h2 id="hardware-h" className="t-h2">Hardware</h2>
        <div className="t-gallery">
          <figure>
            <img src="/projects/midi-breadboard.webp" alt="UPduino board on a breadboard with jumper wires" width={900} height={675} loading="lazy" />
            <figcaption>The UPduino 3.1 on a breadboard, wired for the keyboard version.</figcaption>
          </figure>
          <figure>
            <img src="/projects/midi-shield.webp" alt="Red MIDI shield with its connector" width={900} height={1200} loading="lazy" style={{ objectPosition: "50% 60%" }} />
            <figcaption>The MIDI shield. An optocoupler turns the keyboard&apos;s current into a safe 3.3 V signal.</figcaption>
          </figure>
          <figure>
            <img src="/projects/midi-speaker.webp" alt="A small speaker connected to the breadboard" width={900} height={675} loading="lazy" style={{ objectPosition: "50% 20%" }} />
            <figcaption>The 8 ohm speaker. The FPGA pin only switches a transistor, and the 5 V supply drives the sound.</figcaption>
          </figure>
        </div>
      </section>

      <section className="t-section last wrap" aria-labelledby="team-h">
        <h2 id="team-h" className="t-h2">Team</h2>
        <Facts
          lead
          rows={[
            ["Hande Naz Kavas", "Looper, loop memory, record button wiring"],
            ["Natalie Arai", "MIDI input, VGA display, note lookup"],
            ["Bezawit Gessesse", "MIDI input, shield wiring"],
            ["Cameron Griswold", "Five-button version"],
          ]}
        />
        <p className="t-sub">All four of us worked on the top module, the tone generator and the speaker circuit.</p>
      </section>
      <TechEnd />
    </div>
  );
}

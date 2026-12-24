/** Block diagram of the ES 4 design. Drawn on a fixed 1290 x 460 board that scrolls sideways on phones. */

type Block = { t: string; s: string; x: number; y: number; w: number; h: number; kind?: "mine" | "outside" };
const BLOCKS: Block[] = [
  { t: "Keyboard", s: "Alesis Q25", x: 0, y: 60, w: 124, h: 64, kind: "outside" },
  { t: "Record button", s: "on breadboard", x: 0, y: 216, w: 124, h: 64, kind: "outside" },
  { t: "Oscillator", s: "12 MHz", x: 0, y: 386, w: 124, h: 60, kind: "outside" },
  { t: "Speaker", s: "8 ohm", x: 1160, y: 60, w: 124, h: 64, kind: "outside" },
  { t: "Monitor", s: "VGA", x: 1160, y: 386, w: 124, h: 60, kind: "outside" },
  { t: "sync", s: "2 flip-flops", x: 180, y: 60, w: 110, h: 64 },
  { t: "uart", s: "bits to bytes", x: 320, y: 60, w: 116, h: 64 },
  { t: "midi_parser", s: "note and gate", x: 466, y: 60, w: 126, h: 64 },
  { t: "key_state", s: "25 held keys", x: 466, y: 146, w: 126, h: 64 },
  { t: "looper", s: "records and replays", x: 624, y: 60, w: 170, h: 220, kind: "mine" },
  { t: "note_lut", s: "note to period", x: 826, y: 60, w: 122, h: 64 },
  { t: "tone counter", s: "square wave", x: 980, y: 60, w: 122, h: 64 },
  { t: "sync", s: "2 flip-flops", x: 180, y: 216, w: 110, h: 64 },
  { t: "PLL", s: "25.125 MHz", x: 180, y: 386, w: 110, h: 60 },
  { t: "vga", s: "row, column, sync", x: 320, y: 386, w: 146, h: 60 },
  { t: "keyboard_display", s: "color per pixel", x: 624, y: 386, w: 170, h: 60 },
];
const WIRES = [
  "M124 92H180", "M290 92H320", "M436 92H466", "M592 92H624", "M794 92H826", "M948 92H980", "M1102 92H1160",
  "M451 92V178H466", "M592 178H624", "M124 248H180", "M290 248H624", "M676 280V386",
  "M124 416H180", "M290 416H320", "M466 416H624", "M794 416H1160",
];

export default function SystemDiagram() {
  return (
    <div className="t-scroll" tabIndex={0} role="group" aria-label="Block diagram, scrolls sideways on small screens">
      <div className="t-diagram">
        <div className="zone" style={{ top: 0, height: 300 }} />
        <div className="zone" style={{ top: 340, height: 120 }} />
        <svg width="1290" height="460" aria-hidden="true">
          <defs>
            <marker id="tip" viewBox="0 0 9 9" refX="8.5" refY="4.5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M0 0L9 4.5L0 9Z" />
            </marker>
          </defs>
          {WIRES.map((d) => (
            <path key={d} d={d} markerEnd="url(#tip)" />
          ))}
        </svg>
        <p style={{ left: 180, top: 14 }}>48 MHz, sound and MIDI</p>
        <p style={{ left: 850, top: 354 }}>25.125 MHz, picture</p>
        <p style={{ left: 690, top: 309 }}>25 held keys, through two flip-flops</p>
        {BLOCKS.map((b) => (
          <div key={`${b.t}-${b.x}-${b.y}`} className={`block ${b.kind ?? ""}`} style={{ left: b.x, top: b.y, width: b.w, height: b.h }}>
            <b>{b.t}</b>
            <span>{b.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

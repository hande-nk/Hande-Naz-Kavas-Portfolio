// A browser copy of the VGA display and looper from the ES 4 project.
// Key sizes, colors and rules follow keyboard_display.sv and looper.sv in hande-nk/music-glove.

export const SCREEN = { w: 640, h: 480, keyH: 120, blackH: 75, rows: 180 };

/** One color per key, two bits each for red, green and blue. */
const COLORS = [
  "110000", "110100", "111000", "111100", "101100", "011100", "001100", "001101", "001110", "001111", "001011", "000111", "000011",
  "010011", "100011", "110011", "110010", "110001", "111010", "111110", "101110", "101111", "101011", "111011", "110101",
].map((bits) => [0, 2, 4].map((i) => parseInt(bits.slice(i, i + 2), 2)));

const css = (key: number, dark = false) => `rgb(${COLORS[key].map((v) => (dark ? v >> 1 : v) * 85).join(",")})`;

type Lane = { key: number; x: number; w: number; black: boolean };
const WHITE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24];
const LANES: Lane[] = WHITE.flatMap((key, i) => {
  const white: Lane = { key, x: 5 + i * 42, w: 42, black: false };
  return WHITE[i + 1] - key === 2 ? [white, { key: key + 1, x: 5 + (i + 1) * 42 - 13, w: 26, black: true }] : [white];
}).sort((a, b) => Number(a.black) - Number(b.black)); // black keys are drawn last, on top

/** Letters that play the lower octave. */
export const LETTERS: Record<string, number> = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12 };

/** The key under a point on the 640 x 480 screen, or -1. */
export function keyAt(x: number, y: number): number {
  const hits = LANES.filter((l) => x >= l.x && x < l.x + l.w && (!l.black || y < SCREEN.blackH || y >= SCREEN.keyH));
  return hits.length ? hits[hits.length - 1].key : -1;
}

/** Key 0 is MIDI note 48. */
export const frequency = (key: number) => 440 * 2 ** ((key + 48 - 69) / 12);

/** One saved moment: the note on the speaker (-1 is silence) and every key held. */
type Sample = { note: number; held: number[] };

const SONG: [key: number, frames: number][] = [
  [0, 20], [4, 20], [7, 20], [12, 34], [-1, 10], [9, 20], [7, 20], [4, 34], [-1, 10],
  [2, 20], [5, 20], [9, 20], [14, 34], [-1, 10], [11, 20], [7, 40], [-1, 26],
];

export class Looper {
  tape: Sample[] = SONG.flatMap(([note, n]) => Array.from({ length: n }, () => ({ note, held: note < 0 ? [] : [note] })));
  recording = false;
  /** The note the speaker plays now, or -1. */
  sound = -1;
  shown = new Set<number>();
  private held = new Set<number>();
  private live = -1;
  private pos = 0;
  private history: Set<number>[] = [];

  press(key: number) {
    if (key < 0 || this.held.has(key)) return;
    this.held.add(key);
    this.live = key;
  }
  release(key: number) {
    this.held.delete(key);
    if (this.live === key) this.live = -1;
  }
  releaseAll() {
    this.held.clear();
    this.live = -1;
  }
  /** Starts a new take, or ends it and loops from the start. */
  toggleRecord() {
    this.recording = !this.recording;
    this.pos = 0;
    if (this.recording) this.tape = [];
  }
  clear() {
    this.tape = [];
    this.pos = 0;
    this.recording = false;
  }

  /** One frame, 1/60 s. */
  step() {
    let loop: Sample = { note: -1, held: [] };
    if (this.recording) {
      // same limit as the hardware, which wraps around here instead of stopping
      if (this.tape.length < 179 * 60) this.tape.push({ note: this.live, held: [...this.held] });
    } else if (this.tape.length) {
      loop = this.tape[this.pos];
      this.pos = (this.pos + 1) % this.tape.length;
    }
    this.sound = this.live >= 0 ? this.live : loop.note; // a live note mutes the loop
    this.shown = new Set([...this.held, ...loop.held]);
    this.history.unshift(this.shown);
    if (this.history.length > SCREEN.rows) this.history.pop();
  }

  draw(c: CanvasRenderingContext2D) {
    c.fillStyle = "#000";
    c.fillRect(0, 0, SCREEN.w, SCREEN.h);
    for (const l of LANES) {
      const inset = l.black ? 0 : 1;
      c.fillStyle = css(l.key);
      this.history.forEach((keys, i) => {
        if (keys.has(l.key)) c.fillRect(l.x + inset, SCREEN.keyH + i * 2, l.w - inset * 2, 2);
      });
    }
    for (const l of LANES) {
      const on = this.shown.has(l.key);
      if (l.black) {
        c.fillStyle = on ? css(l.key, true) : "#000";
        c.fillRect(l.x, 0, l.w, SCREEN.blackH);
      } else {
        c.fillStyle = "#aaa";
        c.fillRect(l.x, 0, l.w, SCREEN.keyH);
        c.fillStyle = on ? css(l.key, true) : "#fff";
        c.fillRect(l.x + 1, 0, l.w - 2, SCREEN.keyH - 1);
      }
    }
  }
}

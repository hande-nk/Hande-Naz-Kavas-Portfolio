"use client";

import { useEffect, useRef, useState } from "react";
import { frequency, keyAt, LETTERS, Looper, SCREEN } from "@/lib/looper";
import { prefersReducedMotion } from "@/lib/eggs";

const FRAME = 1000 / 60;
type Audio = { ctx: AudioContext; osc: OscillatorNode; gain: GainNode };

/** The playable copy of the ES 4 display: play, record, loop. */
export default function LoopKeyboard() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Looper | null>(null);
  const audio = useRef<Audio | null>(null);
  const soundOn = useRef(false);
  const touched = useRef(false);
  const pointerKey = useRef(-1);
  const [recording, setRecording] = useState(false);
  const [sound, setSound] = useState(false);
  const [take, setTake] = useState<"sample" | "yours" | "none">("sample");

  useEffect(() => {
    const looper = new Looper();
    engine.current = looper;
    const ctx = canvas.current?.getContext("2d");
    for (let i = 0; i < 175; i++) looper.step(); // so the first frame already has notes on it
    if (ctx) looper.draw(ctx);

    let raf = 0;
    let last = performance.now();
    let owed = 0;
    let playing = -1;
    const tick = (now: number) => {
      owed = Math.min(owed + now - last, 100);
      last = now;
      // with reduced motion on, nothing moves until someone uses it
      if (touched.current || !prefersReducedMotion()) {
        let moved = false;
        while (owed >= FRAME) {
          looper.step();
          owed -= FRAME;
          moved = true;
        }
        if (moved && ctx) looper.draw(ctx);
      }
      const a = audio.current;
      const want = soundOn.current ? looper.sound : -1;
      if (a && want !== playing) {
        if (want >= 0) a.osc.frequency.setValueAtTime(frequency(want), a.ctx.currentTime);
        a.gain.gain.setTargetAtTime(want >= 0 ? 0.05 : 0, a.ctx.currentTime, 0.004);
        playing = want;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      void audio.current?.ctx.close();
      audio.current = null;
    };
  }, []);

  const keyFrom = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return keyAt(((e.clientX - r.left) / r.width) * SCREEN.w, ((e.clientY - r.top) / r.height) * SCREEN.h);
  };
  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    touched.current = true;
    e.currentTarget.focus({ preventScroll: true });
    pointerKey.current = keyFrom(e);
    engine.current?.press(pointerKey.current);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (pointerKey.current < 0) return;
    const key = keyFrom(e);
    if (key < 0 || key === pointerKey.current) return;
    engine.current?.release(pointerKey.current);
    pointerKey.current = key;
    engine.current?.press(key);
  };
  const up = () => {
    if (pointerKey.current >= 0) engine.current?.release(pointerKey.current);
    pointerKey.current = -1;
  };
  const letter = (e: React.KeyboardEvent) => (e.metaKey || e.ctrlKey || e.altKey ? undefined : LETTERS[e.key.toLowerCase()]);

  const toggleRecord = () => {
    touched.current = true;
    engine.current?.toggleRecord();
    setRecording((r) => !r);
    setTake("yours");
  };
  const toggleSound = () => {
    touched.current = true;
    if (!audio.current) {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      gain.gain.value = 0;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      audio.current = { ctx, osc, gain };
    }
    void audio.current.ctx.resume();
    soundOn.current = !soundOn.current;
    setSound(soundOn.current);
  };
  const clear = () => {
    engine.current?.clear();
    setRecording(false);
    setTake("none");
  };

  const status = recording ? "Recording your take." : take === "sample" ? "Looping a sample take." : take === "yours" ? "Looping your take." : "The loop is empty.";

  return (
    <div className="t-play">
      <div className="t-play-copy">
        <h2 id="play-h" className="t-h2">
          Play it
        </h2>
        <p>This is a browser copy of our display. It uses the same key sizes, the same 25 colors and the same rule that a live note mutes the loop.</p>
        <p>Click the keys, or click once and use your keyboard: A to K for white keys, W to U for black keys. Turn the sound on to hear the square wave.</p>
        <p className="status" aria-live="polite">
          {status}
        </p>
        <div className="t-actions">
          <button type="button" className={`btn ${recording ? "btn-primary" : "t-btn-light"}`} onClick={toggleRecord}>
            {recording ? "Stop and loop" : "Record"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={toggleSound}>
            {sound ? "Turn sound off" : "Turn sound on"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={clear}>
            Clear loop
          </button>
        </div>
      </div>
      <div className="t-screen">
        <canvas
          ref={canvas}
          width={SCREEN.w}
          height={SCREEN.h}
          tabIndex={0}
          role="application"
          aria-label="Playable 25-key keyboard. Use the letter keys A to K and W to U."
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={up}
          onPointerCancel={up}
          onKeyDown={(e) => {
            const key = letter(e);
            if (key === undefined || e.repeat) return;
            touched.current = true;
            engine.current?.press(key);
          }}
          onKeyUp={(e) => {
            const key = LETTERS[e.key.toLowerCase()];
            if (key !== undefined) engine.current?.release(key);
          }}
          onBlur={() => engine.current?.releaseAll()}
        />
      </div>
    </div>
  );
}

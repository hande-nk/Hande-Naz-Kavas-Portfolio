"use client";

import { useEffect, useRef, useState } from "react";

const MORSE: Record<string, string> = {
  ".-": "A", "-...": "B", "-.-.": "C", "-..": "D", ".": "E", "..-.": "F", "--.": "G", "....": "H", "..": "I",
  ".---": "J", "-.-": "K", ".-..": "L", "--": "M", "-.": "N", "---": "O", ".--.": "P", "--.-": "Q", ".-.": "R",
  "...": "S", "-": "T", "..-": "U", "...-": "V", ".--": "W", "-..-": "X", "-.--": "Y", "--..": "Z",
};
const DASH_MS = 260;
const LETTER_GAP = 800;
const WORD_GAP = 1800;

/**
 * The blink decoder from Blink-to-speech, with a space bar instead of a headband.
 * Hold the eye (or space while it is focused): short is a dot, long is a dash. A pause ends the letter.
 */
export default function MorseDecoder() {
  const [code, setCode] = useState("");
  const [text, setText] = useState("");
  const [pressing, setPressing] = useState(false);
  const down = useRef<number | null>(null);
  const gapTimer = useRef<number | undefined>(undefined);
  const wordTimer = useRef<number | undefined>(undefined);
  const codeRef = useRef("");

  const commit = () => {
    const c = codeRef.current;
    if (!c) return;
    setText((t) => (t + (MORSE[c] ?? "?")).slice(-14));
    codeRef.current = "";
    setCode("");
    wordTimer.current = window.setTimeout(() => setText((t) => (t && !t.endsWith(" ") ? t + " " : t)), WORD_GAP - LETTER_GAP);
  };

  const press = () => {
    if (down.current !== null) return;
    window.clearTimeout(gapTimer.current);
    window.clearTimeout(wordTimer.current);
    down.current = performance.now();
    setPressing(true);
  };
  const release = () => {
    if (down.current === null) return;
    const held = performance.now() - down.current;
    down.current = null;
    setPressing(false);
    codeRef.current = (codeRef.current + (held >= DASH_MS ? "-" : ".")).slice(0, 6);
    setCode(codeRef.current);
    gapTimer.current = window.setTimeout(commit, LETTER_GAP);
  };

  useEffect(() => () => {
    window.clearTimeout(gapTimer.current);
    window.clearTimeout(wordTimer.current);
  }, []);

  const speak = () => {
    const words = text.trim() || "hi";
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(words.toLowerCase()));
    }
  };

  return (
    <>
      <div className="decoder">
        <button
          type="button"
          className={`eye${pressing ? " pressing" : ""}`}
          aria-label="Blink. Hold briefly for a dot, longer for a dash. Space works while this is focused."
          onPointerDown={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
            press();
          }}
          onPointerUp={release}
          onPointerLeave={release}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              if (!e.repeat) press();
            }
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              release();
            }
          }}
        >
          <svg width="150" height="80" viewBox="0 0 120 64" aria-hidden="true" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round">
            <g className="lid">
              <path d="M8 32 C 30 6, 90 6, 112 32" />
              <path d="M8 32 C 30 58, 90 58, 112 32" />
              <circle cx="60" cy="32" r="14" fill="#ffffff" />
              <circle cx="60" cy="32" r="5" fill="#1f2fd0" stroke="none" />
            </g>
            <path d="M30 18 l-6 -9 M48 12 l-2 -10 M72 12 l2 -10 M90 18 l6 -9" />
          </svg>
        </button>
        <div className="tape" aria-label={code ? `Current letter: ${code.replace(/\./g, "dot ").replace(/-/g, "dash ")}` : "Waiting for a blink"}>
          {code
            ? code.split("").map((s, i) => <span key={i} className={s === "." ? "dot" : "dash"} />)
            : (
              <>
                <span className="dot" style={{ opacity: 0.35 }} />
                <span className="dot" style={{ opacity: 0.35 }} />
                <span className="dot" style={{ opacity: 0.35 }} />
                <span className="dot" style={{ opacity: 0.35 }} />
                <span className="gap" />
                <span className="dot" style={{ opacity: 0.35 }} />
                <span className="dot" style={{ opacity: 0.35 }} />
              </>
            )}
        </div>
        <p className="out" aria-live="polite">{text || " "}</p>
        <p className="hint">{text ? "Pause to end a letter" : "Four short blinks, then two, says HI"}</p>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button type="button" className="btn btn-ghost-white" onClick={speak}>
          <span>Speak it</span>
        </button>
        {text && (
          <button type="button" className="btn btn-ghost-white" onClick={() => setText("")}>
            <span>Clear</span>
          </button>
        )}
      </div>
    </>
  );
}

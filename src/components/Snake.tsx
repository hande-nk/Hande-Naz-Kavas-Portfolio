"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { openSnake } from "@/lib/eggs";

type Cell = { x: number; y: number };
type Dir = { x: number; y: number };

const GRID = 20;
const BEST_KEY = "hnk-snake-best";
const DIRS: Record<string, Dir> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
const KEYS: Record<string, keyof typeof DIRS> = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right",
};
const C = { board: "#0d0e12", grid: "rgba(255,255,255,0.04)", snake: "#f2f3f5", food: "#d01f1f", eye: "#0d0e12" };

/** A button that opens the game. */
export function SnakeButton({ className = "btn btn-primary", children }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={openSnake}>
      {children ?? "Play snake"}
    </button>
  );
}

/** Mounted once in the layout. Opens on "hnk:snake". */
export default function SnakeHost() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener("hnk:snake", on);
    return () => window.removeEventListener("hnk:snake", on);
  }, []);
  return open ? <SnakeModal onClose={() => setOpen(false)} /> : null;
}

function readBest() {
  try {
    return Number(window.localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function SnakeModal({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [phase, setPhase] = useState<"ready" | "playing" | "paused" | "over">("ready");
  const game = useRef({ snake: [] as Cell[], dir: DIRS.right, queue: [] as Dir[], food: { x: 14, y: 10 } as Cell, score: 0 });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const size = canvas.width;
    const c = size / GRID;
    ctx.fillStyle = C.board;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID; i++) {
      ctx.beginPath();
      ctx.moveTo(i * c + 0.5, 0);
      ctx.lineTo(i * c + 0.5, size);
      ctx.moveTo(0, i * c + 0.5);
      ctx.lineTo(size, i * c + 0.5);
      ctx.stroke();
    }
    const g = game.current;
    ctx.fillStyle = C.food;
    ctx.fillRect(g.food.x * c + c * 0.15, g.food.y * c + c * 0.15, c * 0.7, c * 0.7);
    if (g.snake.length) {
      ctx.strokeStyle = C.snake;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = c * 0.62;
      ctx.beginPath();
      g.snake.forEach((s, i) => {
        const px = s.x * c + c / 2;
        const py = s.y * c + c / 2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      const h = g.snake[0];
      ctx.fillStyle = C.eye;
      const ex = g.dir.y !== 0 ? c * 0.15 : 0;
      const ey = g.dir.x !== 0 ? c * 0.15 : 0;
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(h.x * c + c / 2 + ex * sgn + g.dir.x * c * 0.12, h.y * c + c / 2 + ey * sgn + g.dir.y * c * 0.12, c * 0.08, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, []);

  const placeFood = () => {
    const g = game.current;
    for (;;) {
      const f = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
      if (!g.snake.some((s) => s.x === f.x && s.y === f.y)) return (g.food = f);
    }
  };

  const reset = useCallback(() => {
    const g = game.current;
    g.snake = [{ x: 6, y: 10 }, { x: 5, y: 10 }, { x: 4, y: 10 }];
    g.dir = DIRS.right;
    g.queue = [];
    g.score = 0;
    setScore(0);
    placeFood();
    draw();
  }, [draw]);

  const turn = useCallback((name: keyof typeof DIRS) => {
    const g = game.current;
    const last = g.queue[g.queue.length - 1] ?? g.dir;
    const d = DIRS[name];
    if (d.x === -last.x && d.y === -last.y) return;
    if (g.queue.length < 3) g.queue.push(d);
  }, []);

  const start = useCallback(() => {
    if (phase === "over" || phase === "ready") reset();
    setPhase("playing");
  }, [phase, reset]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = 400 * dpr;
    canvas.height = 400 * dpr;
    setBest(readBest());
    reset();
    const prevFocus = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      prevFocus?.focus?.();
    };
  }, [reset]);

  useEffect(() => {
    if (phase !== "playing") return;
    let timer: number;
    const step = () => {
      const g = game.current;
      if (g.queue.length) g.dir = g.queue.shift()!;
      const head = { x: g.snake[0].x + g.dir.x, y: g.snake[0].y + g.dir.y };
      const hitWall = head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID;
      const hitSelf = g.snake.slice(0, -1).some((s) => s.x === head.x && s.y === head.y);
      if (hitWall || hitSelf) {
        setPhase("over");
        const b = Math.max(readBest(), g.score);
        try {
          window.localStorage.setItem(BEST_KEY, String(b));
        } catch {}
        setBest(b);
        return;
      }
      g.snake.unshift(head);
      if (head.x === g.food.x && head.y === g.food.y) {
        g.score++;
        setScore(g.score);
        placeFood();
      } else g.snake.pop();
      draw();
      timer = window.setTimeout(step, Math.max(70, 140 - Math.floor(g.score / 4) * 10));
    };
    timer = window.setTimeout(step, 140);
    return () => window.clearTimeout(timer);
  }, [phase, draw]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key === "Tab") {
        // keep focus inside the dialog
        const f = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!f || !f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        if ((e.target as HTMLElement)?.classList?.contains("snake-close")) return;
        e.preventDefault();
        if (phase === "playing") setPhase("paused");
        else start();
        return;
      }
      const name = KEYS[e.key];
      if (name) {
        e.preventDefault();
        if (phase !== "playing") start();
        turn(name);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, start, turn, onClose]);

  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (phase !== "playing") start();
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
  };

  const pad = (name: keyof typeof DIRS, label: string, glyph: string) => (
    <button type="button" className={`pad-${name}`} aria-label={label} onClick={() => { if (phase !== "playing") start(); turn(name); }}>
      {glyph}
    </button>
  );

  return (
    <div className="scrim" onClick={onClose}>
      <div ref={dialogRef} className="snake" role="dialog" aria-modal="true" aria-label="Snake" tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <div className="snake-inner">
          <div className="snake-head">
            <h2>Snake</h2>
            <p>
              Score {score} <span style={{ color: "#5c6270" }}>/</span> best {best}
            </p>
            <button type="button" className="snake-close" onClick={onClose} aria-label="Close the game">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M2 2l10 10M12 2L2 12" />
              </svg>
            </button>
          </div>
          <div className="snake-board" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <canvas ref={canvasRef} />
            {phase !== "playing" && (
              <button type="button" className="snake-overlay" onClick={start}>
                <span>
                  {phase === "ready" && "Eat the red squares. Stay off your own tail."}
                  {phase === "paused" && "Paused"}
                  {phase === "over" && (score > 0 && score >= best ? `New best: ${score}` : `You scored ${score}. Again?`)}
                </span>
                <small>{phase === "paused" ? "Space to resume" : "Press space, an arrow key, or tap"}</small>
              </button>
            )}
          </div>
          <div className="snake-pad" aria-label="Direction controls">
            {pad("up", "Up", "↑")}
            {pad("left", "Left", "←")}
            {pad("down", "Down", "↓")}
            {pad("right", "Right", "→")}
          </div>
          <p className="snake-foot">Arrows or WASD to steer. Space pauses, Esc closes.</p>
        </div>
      </div>
    </div>
  );
}

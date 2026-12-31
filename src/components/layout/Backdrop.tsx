"use client";

import { useEffect, useRef } from "react";

/** Pairs of lights. A section picks one with `data-glow`, and the page fades to it on scroll. */
const lights = {
  violet: ["#6d4ae0", "#d08a45"],
  sky: ["#2f7fe0", "#a83358"],
  green: ["#178a62", "#c79a3c"],
  ember: ["#d2603a", "#4a55d6"],
} as const;

export type Glow = keyof typeof lights;

const GRID = 72;
const SPEED = 110;
const TAIL = 170;

interface Signal {
  x: number;
  y: number;
  dx: number;
  dy: number;
  /** Where the signal turned, newest first. The oldest one is where it started. */
  corners: { x: number; y: number }[];
}

const randomPoint = (size: number) => Math.round((Math.random() * size) / GRID) * GRID;

function newSignal(width: number, height: number): Signal {
  const sideways = Math.random() < 0.5;
  const sign = Math.random() < 0.5 ? 1 : -1;
  const start = { x: randomPoint(width), y: randomPoint(height) };
  return { ...start, dx: sideways ? sign : 0, dy: sideways ? 0 : sign, corners: [start] };
}

function moveSignal(signal: Signal, distance: number) {
  const along = signal.dx ? signal.x : signal.y;
  const sign = signal.dx || signal.dy;
  const node = (sign > 0 ? Math.floor(along / GRID) + 1 : Math.ceil(along / GRID) - 1) * GRID;
  const toNode = Math.abs(node - along);

  if (distance < toNode) {
    signal.x += signal.dx * distance;
    signal.y += signal.dy * distance;
    return;
  }

  signal.x += signal.dx * toNode;
  signal.y += signal.dy * toNode;
  if (Math.random() < 0.35) {
    signal.corners = [{ x: signal.x, y: signal.y }, ...signal.corners].slice(0, 4);
    const turn = Math.random() < 0.5 ? 1 : -1;
    [signal.dx, signal.dy] = [signal.dy * turn, signal.dx * turn];
  }
}

function drawSignal(context: CanvasRenderingContext2D, signal: Signal, color: string) {
  context.strokeStyle = color;
  context.fillStyle = color;
  let left = TAIL;
  let from = { x: signal.x, y: signal.y };

  for (const point of signal.corners) {
    const length = Math.abs(point.x - from.x) + Math.abs(point.y - from.y);
    if (length === 0) continue;
    const part = Math.min(length, left);
    const to = {
      x: from.x + ((point.x - from.x) / length) * part,
      y: from.y + ((point.y - from.y) / length) * part,
    };
    context.globalAlpha = 0.32 * (left / TAIL);
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
    left -= part;
    if (left <= 0) break;
    from = to;
  }

  context.globalAlpha = 0.65;
  context.fillRect(signal.x - 2, signal.y - 2, 4, 4);
}

/** The moving background: two slow lights, a grid, and small signals that travel along it. */
export default function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const [first, second] = lights[(entry.target as HTMLElement).dataset.glow as Glow] ?? lights.violet;
          root.style.setProperty("--glow", first);
          root.style.setProperty("--glow-2", second);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-glow]").forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      root.style.removeProperty("--glow");
      root.style.removeProperty("--glow-2");
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let signals: Signal[] = [];

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.scale(ratio, ratio);
      context.lineWidth = 1.5;
      signals = Array.from({ length: Math.min(10, Math.ceil(width / 150)) }, () => newSignal(width, height));
    };
    resize();
    addEventListener("resize", resize);

    let last = performance.now();
    let color = "";
    let frames = 0;
    let frame = requestAnimationFrame(function draw(now) {
      // A tab that was in the background comes back with one very long step.
      const distance = (Math.min(now - last, 50) / 1000) * SPEED;
      last = now;
      if (frames++ % 12 === 0) color = getComputedStyle(document.documentElement).getPropertyValue("--glow-2");

      context.clearRect(0, 0, width, height);
      signals = signals.map((signal) => {
        moveSignal(signal, distance);
        drawSignal(context, signal, color);
        const gone =
          signal.x < -TAIL || signal.y < -TAIL || signal.x > width + TAIL || signal.y > height + TAIL;
        return gone ? newSignal(width, height) : signal;
      });
      frame = requestAnimationFrame(draw);
    });

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute -left-[20vw] -top-[25vh] size-[75vmax] animate-[drift_24s_ease-in-out_infinite_alternate] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--glow)_var(--glow-strength),transparent),transparent)]" />
      <div className="absolute -bottom-[35vh] -right-[22vw] size-[70vmax] animate-[drift_30s_ease-in-out_infinite_alternate-reverse] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--glow-2)_calc(var(--glow-strength)*0.7),transparent),transparent)]" />
      <div className="absolute inset-0 opacity-45 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-size-[72px_72px] mask-[radial-gradient(ellipse_at_70%_20%,black,transparent_70%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 size-full opacity-70 dark:opacity-100" />
    </div>
  );
}

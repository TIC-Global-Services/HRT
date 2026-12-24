"use client";

import { useEffect, useRef } from "react";

/*
 * Soft glows seen through vertical fluted glass. The glow is painted on a tiny canvas that the
 * browser stretches to size, which costs almost nothing. Animating full-size CSS gradients or
 * masks instead repaints every flute on every frame and drops the page to a few frames a second.
 */

// How much of the scene each flute squeezes in, matching FlutedGlassBackground
const SQUEEZE = 1.9;
const FLUTE_PX = 12; // canvas pixels across one flute
const ROWS = 48; // canvas pixels from top to bottom
const FRAME_MS = 32; // about 30 frames a second, plenty for slow, soft shapes

type Rgb = [number, number, number];

/** Position and size are fractions of the canvas */
interface Lobe {
  x: number;
  y: number;
  rx: number;
  ry: number;
  color: Rgb;
}

/** Overlapping lobes melt together into one uneven shape */
function paint(context: CanvasRenderingContext2D, image: ImageData, flutes: number, lobes: Lobe[], strength: number) {
  const { width, height, data } = image;

  // A lobe's falloff is its column value times its row value, so each is worked out only once
  const falloff = lobes.map(({ x, y, rx, ry }) => {
    const columns = new Float32Array(width);
    const rows = new Float32Array(height);
    for (let i = 0; i < width; i++) {
      const position = ((i + 0.5) / width) * flutes;
      const middle = Math.floor(position) + 0.5;
      const seen = (middle + (position - middle) * SQUEEZE) / flutes;
      columns[i] = Math.exp(-(((seen - x) / rx) ** 2));
    }
    for (let j = 0; j < height; j++) rows[j] = Math.exp(-((((j + 0.5) / height - y) / ry) ** 2));
    return { columns, rows };
  });

  // Each flute catches light along its left edge
  const shine = new Float32Array(width);
  for (let i = 0; i < width; i++) shine[i] = 1 - 0.45 * Math.max(0, 1 - (i % FLUTE_PX) / (FLUTE_PX * 0.5));

  for (let j = 0, p = 0; j < height; j++) {
    for (let i = 0; i < width; i++, p += 4) {
      let total = 0;
      let r = 0;
      let g = 0;
      let b = 0;
      for (let k = 0; k < lobes.length; k++) {
        const weight = falloff[k].columns[i] * falloff[k].rows[j];
        const color = lobes[k].color;
        total += weight;
        r += weight * color[0];
        g += weight * color[1];
        b += weight * color[2];
      }
      const scale = total > 0 ? 1 / total : 0;
      data[p] = r * scale;
      data[p + 1] = g * scale;
      data[p + 2] = b * scale;
      data[p + 3] = 255 * strength * shine[i] * (1 - Math.exp(-1.3 * total ** 1.4));
    }
  }
  context.putImageData(image, 0, 0);
}

function prepare(canvas: HTMLCanvasElement, flutes: number) {
  canvas.width = flutes * FLUTE_PX;
  canvas.height = ROWS;
  const context = canvas.getContext("2d");
  return context && { context, image: context.createImageData(canvas.width, canvas.height) };
}

const canvasClass =
  "pointer-events-none absolute inset-0 block h-full w-full select-none will-change-[transform,opacity] transition-opacity duration-500 starting:opacity-0";

export interface FlutedHoverProps {
  /** Number of flutes across the parent */
  count?: number;
  /** Size of the glow in px */
  radius?: number;
}

const HOVER_COLOR: Rgb = [255, 84, 20];
const HOVER_EDGE: Rgb = [255, 160, 64];

/**
 * Glow behind fluted glass that follows the mouse over its parent element.
 * The parent needs `relative overflow-hidden`; content above it needs `relative`.
 */
export default function FlutedHover({ count = 9, radius = 220 }: FlutedHoverProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const surface = prepare(canvas, count);
    if (!surface) return;

    let frame = 0;
    let last = 0;
    let box = parent.getBoundingClientRect();
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const draw = (now: number) => {
      frame = 0;
      if (now - last >= FRAME_MS) {
        const ease = 1 - Math.exp(-Math.min(now - last, 64) / 110);
        last = now;
        current.x += (target.x - current.x) * ease;
        current.y += (target.y - current.y) * ease;
        const x = current.x / box.width;
        const y = current.y / box.height;
        const rx = radius / box.width;
        const ry = radius / box.height;
        paint(
          surface.context,
          surface.image,
          count,
          [
            { x, y, rx: rx * 0.3, ry: ry * 0.3, color: HOVER_COLOR },
            { x, y, rx: rx * 0.58, ry: ry * 0.58, color: HOVER_EDGE },
          ],
          0.75
        );
      }
      // Rest once the glow has caught up with the pointer
      if (Math.hypot(target.x - current.x, target.y - current.y) > 0.5) frame = requestAnimationFrame(draw);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const enter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      box = parent.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      // Start slightly off, so the first frame is always drawn
      current.x = target.x - 1;
      current.y = target.y;
      canvas.style.opacity = "1";
      start();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      box = parent.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      start();
    };
    const leave = () => {
      canvas.style.opacity = "0";
    };

    parent.addEventListener("pointerenter", enter);
    parent.addEventListener("pointermove", move, { passive: true });
    parent.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      parent.removeEventListener("pointerenter", enter);
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
    };
  }, [count, radius]);

  return <canvas ref={ref} aria-hidden="true" className={canvasClass} style={{ opacity: 0 }} />;
}

/** Lobes of the wandering blob at a given time. Kept to the upper part, clear of small text below. */
const blobAt = (t: number): Lobe[] => [
  { x: 0.2 + 0.1 * Math.sin(t * 0.55), y: 0.16 + 0.1 * Math.cos(t * 0.7), rx: 0.1, ry: 0.2, color: [255, 84, 28] },
  { x: 0.36 + 0.09 * Math.cos(t * 0.43), y: 0.32 + 0.1 * Math.sin(t * 0.52), rx: 0.13, ry: 0.13, color: [255, 112, 30] },
  { x: 0.54 + 0.08 * Math.cos(t * 0.36), y: 0.12 + 0.12 * Math.sin(t * 0.6 + 2), rx: 0.13, ry: 0.18, color: [255, 184, 92] },
];

/**
 * Soft blob behind fluted glass that wanders around and changes shape on its own.
 * The parent needs `relative overflow-hidden`; content above it needs `relative`.
 */
export function FlutedDrift({ count = 16 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const surface = prepare(canvas, count);
    if (!surface) return;

    const draw = (seconds: number) => paint(surface.context, surface.image, count, blobAt(seconds), 0.7);
    draw(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const started = performance.now();
    let last = started;
    let frame = requestAnimationFrame(function loop(now) {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      draw((now - started) / 1000);
    });
    return () => cancelAnimationFrame(frame);
  }, [count]);

  return <canvas ref={ref} aria-hidden="true" className={canvasClass} />;
}

"use client";
import { useEffect, useRef } from "react";
import { gradient } from "@/theme";

function createRamp(palette: readonly string[]) {
  const stops = palette.map((hex) =>
    [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)),
  );
  return Array.from({ length: 1025 }, (_, i) => {
    const j = Math.min(3, i >> 8);
    return stops[j].map((v, c) =>
      Math.round(v + (stops[j + 1][c] - v) * (i / 256 - j)),
    );
  });
}

export function Mesh({
  speed,
  movement,
  grain,
  paused,
  palette = gradient,
}: {
  speed: number;
  movement: number;
  grain: number;
  paused: boolean;
  palette?: readonly string[];
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  const pointer = useRef({ x: 0.5, y: 0.5, strength: 0 });
  useEffect(() => {
    const ramp = createRamp(palette);
    const target = canvas.current!;
    const ctx = target.getContext("2d", { alpha: false })!;
    const width = target.width,
      height = target.height;
    const frame = ctx.createImageData(width, height);
    const p = pointer.current;
    let x = p.x,
      y = p.y,
      light = 0,
      last = performance.now(),
      id = 0;
    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      x = e.clientX / innerWidth;
      y = e.clientY / innerHeight;
      light = 1;
    }
    function leave() {
      light = 0;
    }
    function paint(now: number) {
      const dt = Math.min(0.08, (now - last) / 1000);
      last = now;
      if (!paused) {
        phase.current += (dt * speed * Math.PI) / 12;
        const ease = 1 - Math.exp(-dt * 4);
        p.x += (x - p.x) * ease;
        p.y += (y - p.y) * ease;
        p.strength += (light - p.strength) * ease;
      }
      const t = phase.current,
        amount = movement / 100;
      const aspect = innerWidth / innerHeight;
      const glowX = Math.max(1, aspect) * 3,
        glowY = Math.max(1, 1 / aspect) * 3;
      const { sin, cos } = Math;
      let k = 0;
      // Bend the horizontal palette into broad, slowly shifting bands.
      for (let row = 0; row < height; row++) {
        const v = row / height;
        const bend = sin(5 * v + t) * 0.32 + cos(8 * v - 1.4 * t) * 0.14;
        const dy = ((v - p.y) * glowY) ** 2;
        for (let col = 0; col < width; col++) {
          const u = col / (width - 1);
          const wave =
            sin(6 * u + 4 * v - t + bend * 3) * 0.27 +
            cos(9 * u - 5 * v + t * 1.3) * 0.13;
          const glow =
            (0.32 * p.strength) / (1 + dy + ((u - p.x) * glowX) ** 2);
          const index = Math.round(1024 * (u + amount * (bend + wave + glow)));
          const color = ramp[Math.max(0, Math.min(1024, index))];
          frame.data[k++] = color[0];
          frame.data[k++] = color[1];
          frame.data[k++] = color[2];
          frame.data[k++] = 255;
        }
      }
      ctx.putImageData(frame, 0, 0);
    }
    function tick(now: number) {
      if (now - last >= 1000 / 30 - 1) paint(now);
      id = requestAnimationFrame(tick);
    }
    paint(last);
    if (paused || !movement) return;
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [speed, movement, paused, palette]);
  return (
    <div
      aria-hidden="true"
      className="mesh"
      style={{
        backgroundImage: "linear-gradient(to right," + palette.join(",") + ")",
      }}
    >
      <canvas width="256" height="160" ref={canvas} />
      <div className="grain" style={{ opacity: grain / 100 }} />
    </div>
  );
}

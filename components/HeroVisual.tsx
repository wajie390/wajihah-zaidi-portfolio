"use client";

import { useEffect, useRef, useState } from "react";

const modes = [
  { id: "think", label: "Think", detail: "AI & computer vision" },
  { id: "move", label: "Move", detail: "Robotics & mobile apps" },
  { id: "work", label: "Work", detail: "Practical software" },
] as const;

type Mode = (typeof modes)[number]["id"];

const COUNT = 720;

function shapePoint(mode: Mode, i: number, t: number): [number, number, number] {
  const u = i / COUNT;
  if (mode === "think") {
    // Fibonacci sphere with a slow breathing distortion.
    const y = 1 - u * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = i * 2.399963;
    const wobble = 1 + 0.08 * Math.sin(theta * 3 + t * 1.4 + y * 4);
    return [Math.cos(theta) * r * wobble, y * wobble, Math.sin(theta) * r * wobble];
  }
  if (mode === "move") {
    // Torus knot-like flowing ring.
    const a = u * Math.PI * 2 * 18;
    const b = u * Math.PI * 2 + t * 0.6;
    const tube = 0.32;
    const ring = 0.85;
    return [
      (ring + tube * Math.cos(a)) * Math.cos(b),
      tube * Math.sin(a) + 0.18 * Math.sin(b * 3 + t),
      (ring + tube * Math.cos(a)) * Math.sin(b),
    ];
  }
  // Structured grid terrain.
  const cols = 30;
  const rows = COUNT / cols;
  const cx = (i % cols) / (cols - 1) - 0.5;
  const cz = Math.floor(i / cols) / (rows - 1) - 0.5;
  const h = Math.sin(cx * 6 + t) * Math.cos(cz * 5 + t * 0.7) * 0.28;
  return [cx * 2.1, h, cz * 2.1];
}

export function HeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<Mode>("think");
  const pointerRef = useRef({ x: 0.5, y: 0.45, active: false });
  const [mode, setMode] = useState<Mode>("think");
  const [auto, setAuto] = useState(true);
  const drawOnceRef = useRef<() => void>(() => {});

  useEffect(() => {
    modeRef.current = mode;
    drawOnceRef.current();
  }, [mode]);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setMode((current) => {
        const index = modes.findIndex((item) => item.id === current);
        return modes[(index + 1) % modes.length].id;
      });
    }, 6000);
    return () => window.clearInterval(id);
  }, [auto]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = Array.from({ length: COUNT }, (_, i) => shapePoint(modeRef.current, i, 0));
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let time = 0;
    let last = performance.now();
    const box = { x: 0.5, y: 0.45 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (snap: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const scale = Math.min(width, height) * 0.38;
      const cx = width / 2;
      const cy = height * 0.46;
      const pointer = pointerRef.current;
      const targetX = pointer.active ? pointer.x : 0.5 + Math.sin(time * 0.5) * 0.18;
      const targetY = pointer.active ? pointer.y : 0.45 + Math.cos(time * 0.4) * 0.12;
      box.x += (targetX - box.x) * (snap ? 1 : 0.08);
      box.y += (targetY - box.y) * (snap ? 1 : 0.08);

      const rotY = time * 0.25 + (box.x - 0.5) * 0.8;
      const rotX = 0.35 + (box.y - 0.5) * 0.5;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const size = Math.min(width, height) * 0.3;
      const bx = box.x * width - size / 2;
      const by = box.y * height - size / 2;

      for (let i = 0; i < COUNT; i++) {
        const target = shapePoint(modeRef.current, i, time);
        const p = points[i];
        const k = snap ? 1 : 0.06;
        p[0] += (target[0] - p[0]) * k;
        p[1] += (target[1] - p[1]) * k;
        p[2] += (target[2] - p[2]) * k;

        const x1 = p[0] * cosY - p[2] * sinY;
        const z1 = p[0] * sinY + p[2] * cosY;
        const y1 = p[1] * cosX - z1 * sinX;
        const z2 = p[1] * sinX + z1 * cosX;
        const persp = 2.8 / (2.8 + z2);
        const sx = cx + x1 * scale * persp;
        const sy = cy + y1 * scale * persp;
        const inside = sx > bx && sx < bx + size && sy > by && sy < by + size;
        const r = Math.max(0.8, 1.8 * persp);

        ctx.fillStyle = inside
          ? "#9E1B23"
          : `rgba(245,244,240,${Math.min(0.85, Math.max(0.15, persp - 0.45))})`;
        ctx.fillRect(sx, sy, r, r);
      }

      // Detection-style bounding box.
      ctx.strokeStyle = "rgba(158,27,35,0.35)";
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, by, size, size);
      ctx.strokeStyle = "#9E1B23";
      ctx.lineWidth = 2;
      const c = 14;
      ctx.beginPath();
      for (const [x, y, dx, dy] of [
        [bx, by, 1, 1],
        [bx + size, by, -1, 1],
        [bx, by + size, 1, -1],
        [bx + size, by + size, -1, -1],
      ]) {
        ctx.moveTo(x + dx * c, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + dy * c);
      }
      ctx.stroke();

      const label = modeRef.current.toUpperCase();
      ctx.font = "500 11px ui-monospace, monospace";
      const tw = ctx.measureText(label).width + 12;
      ctx.fillStyle = "#9E1B23";
      ctx.fillRect(bx - 1, by - 19, tw, 18);
      ctx.fillStyle = "#F5F4F0";
      ctx.fillText(label, bx + 5, by - 6);
    };

    const loop = (now: number) => {
      time += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(false);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduce || frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    drawOnceRef.current = () => {
      if (reduce) draw(true);
    };

    resize();
    draw(true);
    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(reduce);
    });
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersection.observe(canvas);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      drawOnceRef.current = () => {};
    };
  }, []);

  const current = modes.find((item) => item.id === mode) ?? modes[0];

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-black text-paper">
      <div className="grid-paper pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="label relative flex items-center justify-between px-4 pt-4 text-paper/70">
        <span className="flex items-center gap-2">
          <span className="pulse-dot h-1.5 w-1.5 bg-lime" aria-hidden="true" />
          Field / {current.label}
        </span>
        <span aria-hidden="true">fig. 00</span>
      </div>
      <div
        className="relative min-h-[260px] flex-1"
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: (event.clientX - rect.left) / rect.width,
            y: (event.clientY - rect.top) / rect.height,
            active: true,
          };
          drawOnceRef.current();
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
          drawOnceRef.current();
        }}
      >
        <svg viewBox="0 0 200 200" className="pointer-events-none absolute left-1/2 top-[46%] h-[80%] -translate-x-1/2 -translate-y-1/2 opacity-25" aria-hidden="true">
          <circle cx="100" cy="100" r="90" fill="none" stroke="#F5F4F0" strokeWidth="0.5" strokeDasharray="2 4" />
          <ellipse cx="100" cy="100" rx="90" ry="30" fill="none" stroke="#F5F4F0" strokeWidth="0.5" />
          <ellipse cx="100" cy="100" rx="30" ry="90" fill="none" stroke="#F5F4F0" strokeWidth="0.5" />
        </svg>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label={`Animated point-cloud illustration for ${current.detail}`}
        />
      </div>
      <div className="relative border-t border-paper/15">
        <p className="px-4 py-3 text-sm text-paper/80" aria-live="off">
          {current.detail}
        </p>
        <div className="grid grid-cols-3 border-t border-paper/15" role="group" aria-label="Visual mode">
          {modes.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={mode === item.id}
              onClick={() => {
                setAuto(false);
                setMode(item.id);
              }}
              className={`label min-h-11 border-r border-paper/15 transition-colors last:border-r-0 ${
                mode === item.id ? "bg-lime text-paper" : "text-paper/75 hover:bg-charcoal"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

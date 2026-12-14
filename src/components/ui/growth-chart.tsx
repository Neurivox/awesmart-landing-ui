"use client";

import { useState } from "react";
import { formatINRCompact, type Point } from "@/lib/finance";

const W = 640;
const H = 280;
const PAD = { t: 16, r: 8, b: 30, l: 8 };

/** Hairline line chart. Primary = accent, secondary = ink dashed. Hover/touch for values. */
export function GrowthChart({
  series,
  secondary,
  legend = ["Total value", "Amount invested"],
}: {
  series: Point[];
  secondary?: Point[];
  legend?: [string, string];
}) {
  const [hover, setHover] = useState<number | null>(null);
  const last = series.length - 1;
  const lines = secondary ?? series.map((p) => ({ ...p, value: p.invested }));
  const max = Math.max(...series.map((p) => p.value), ...lines.map((p) => p.value)) || 1;
  const x = (i: number) => PAD.l + (i / last) * (W - PAD.l - PAD.r);
  const y = (v: number) => H - PAD.b - (v / max) * (H - PAD.t - PAD.b);
  const path = (pts: Point[]) => pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join("");
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(t * last));
  const hp = hover !== null ? series[hover] : null;

  return (
    <figure className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${legend[0]} compared with ${legend[1]} over ${last} years`}
        className="w-full touch-pan-y select-none text-ink"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          setHover(Math.min(last, Math.max(0, Math.round(((px - PAD.l) / (W - PAD.l - PAD.r)) * last))));
        }}
        onPointerLeave={() => setHover(null)}
      >
        {[0.25, 0.5, 0.75, 1].map((t) => (
          <line key={t} x1={PAD.l} x2={W - PAD.r} y1={y(max * t)} y2={y(max * t)} stroke="currentColor" strokeOpacity="0.1" />
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke="currentColor" strokeOpacity="0.35" />
        <path d={path(lines)} fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 5" />
        <path d={path(series)} fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {ticks.map((t) => (
          <text key={t} x={x(t)} y={H - 8} textAnchor={t === 0 ? "start" : t === last ? "end" : "middle"} className="fill-current text-[13px] opacity-60">
            {t === 0 ? "Today" : `Yr ${t}`}
          </text>
        ))}
        {hp && hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" strokeOpacity="0.25" />
            <circle cx={x(hover)} cy={y(hp.value)} r="5" fill="var(--color-paper)" stroke="var(--color-accent)" strokeWidth="2.5" />
          </g>
        )}
      </svg>
      {hp && (
        <div
          className="pointer-events-none absolute top-0 -translate-x-1/2 rounded bg-ink px-3 py-1.5 text-xs text-paper"
          style={{ left: `${Math.min(88, Math.max(12, (x(hover!) / W) * 100))}%` }}
        >
          <span className="opacity-60">Year {hp.year} · </span>
          <span className="numeric font-semibold">{formatINRCompact(hp.value)}</span>
        </div>
      )}
      <figcaption className="mt-3 flex gap-6 text-xs text-ink-2">
        <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-accent" /> {legend[0]}</span>
        <span className="flex items-center gap-2"><i className="h-0 w-5 border-t border-dashed border-ink/55" /> {legend[1]}</span>
      </figcaption>
    </figure>
  );
}

"use client";

import { useState } from "react";

export interface SliderProps {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  display: string;
  onChange: (n: number) => void;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const parse = (s: string) => Number(s.replace(/[^0-9.]/g, ""));

/** Slider for quick exploration + an editable number for exact entry. Both stay in sync. */
export function SliderField({ id, label, min, max, step, value, display, onChange }: SliderProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const fill = ((clamp(value, min, max) - min) / (max - min)) * 100;

  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm text-ink-2">{label}</label>
        <input
          type="text"
          inputMode="decimal"
          aria-label={`${label}, exact value`}
          value={draft ?? display}
          onFocus={(e) => {
            setDraft(String(value));
            e.currentTarget.select();
          }}
          onChange={(e) => {
            setDraft(e.target.value);
            const n = parse(e.target.value);
            if (e.target.value !== "" && n >= min && n <= max) onChange(n);
          }}
          onBlur={() => {
            if (draft !== null && draft !== "") onChange(clamp(parse(draft), min, max));
            setDraft(null);
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          className="numeric w-44 border-b border-transparent bg-transparent text-right font-display text-2xl transition-colors hover:border-rule focus:border-ink focus:outline-none"
        />
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={clamp(value, min, max)}
        style={{ "--fill": `${fill}%` } as React.CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

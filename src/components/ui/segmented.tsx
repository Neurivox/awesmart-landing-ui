"use client";

import { cn } from "@/lib/cn";

export function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { label: string; value: number }[];
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label}>
      <p className="mb-2 text-sm text-ink-2">{label}</p>
      <div className="inline-flex rounded-full border border-ink/20 p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn("rounded-full px-5 py-2 text-sm transition-colors", value === o.value ? "bg-ink text-paper" : "text-ink-2 hover:text-ink")}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

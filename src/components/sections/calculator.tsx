"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getCalculator } from "@/content/calculators";
import { waLink } from "@/content/site";
import { formatINRCompact } from "@/lib/finance";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { GrowthChart } from "@/components/ui/growth-chart";
import { Segmented } from "@/components/ui/segmented";
import { SliderField } from "@/components/ui/slider-field";

// Takes a slug (not the def) so the server can render it: defs hold functions that cannot cross the RSC boundary.
export function Calculator({ slug }: { slug: string }) {
  const def = getCalculator(slug)!;
  const [values, setValues] = useState(() => Object.fromEntries(def.fields.map((f) => [f.key, f.value])));
  const result = useMemo(() => def.compute(values), [def, values]);

  return (
    <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="space-y-7">
        {def.fields
          .filter((f) => !f.showWhen || f.showWhen(values))
          .map((f) =>
            f.options ? (
              <Segmented key={f.key} label={f.label} options={f.options} value={values[f.key]} onChange={(n) => setValues((s) => ({ ...s, [f.key]: n }))} />
            ) : (
              <SliderField
                key={f.key}
                id={`${slug}-${f.key}`}
                label={f.label}
                min={f.min!}
                max={f.max!}
                step={f.step!}
                value={values[f.key]}
                display={f.format!(values[f.key])}
                onChange={(n) => setValues((s) => ({ ...s, [f.key]: n }))}
              />
            ),
          )}
      </div>

      <div>
        <dl className="grid grid-cols-3 gap-4 border-b border-rule pb-6">
          {result.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-[12px] leading-tight text-ink-2">{s.label}</dt>
              <dd className={cn("numeric mt-2 break-words font-display text-[1.65rem] leading-none sm:text-4xl", s.accent && "text-accent")}>{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          {result.series && <GrowthChart series={result.series} secondary={result.secondary} legend={result.legend} />}
          {result.split && <SplitBar {...result.split} />}
        </div>

        {result.table && <ScheduleTable {...result.table} />}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xs text-xs text-ink-3">
            Illustration based on the rates you set. Not a guarantee of returns. Mutual fund investments are subject to market risks.
          </p>
          <Button href={waLink(`Hi Awesmart, I used the ${def.name} and would like help planning this.`)} variant="outline">
            Plan this with an advisor <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function SplitBar({ principal, interest }: { principal: number; interest: number }) {
  const p = (principal / (principal + interest)) * 100;
  return (
    <div className="py-4">
      <div className="flex h-3 overflow-hidden bg-rule">
        <div className="bg-accent transition-all duration-500" style={{ width: `${p}%` }} />
        <div className="bg-ink transition-all duration-500" style={{ width: `${100 - p}%` }} />
      </div>
      <div className="mt-4 flex justify-between text-sm text-ink-2">
        <span><i className="mr-2 inline-block h-2.5 w-2.5 bg-accent" />Principal <b className="numeric font-semibold text-ink">{formatINRCompact(principal)}</b></span>
        <span><i className="mr-2 inline-block h-2.5 w-2.5 bg-ink" />Interest <b className="numeric font-semibold text-ink">{formatINRCompact(interest)}</b></span>
      </div>
    </div>
  );
}

function ScheduleTable({ title, head, rows }: { title: string; head: string[]; rows: string[][] }) {
  return (
    <details className="group mt-8 border-t border-rule pt-4">
      <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-ink-3 transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="mt-3 max-h-80 overflow-auto">
        <table className="numeric w-full text-right text-sm">
          <thead className="sticky top-0 bg-paper text-xs text-ink-2">
            <tr>{head.map((h, i) => <th key={h} scope="col" className={cn("py-2 font-medium", i === 0 && "text-left")}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t border-rule">
                {r.map((c, i) => <td key={i} className={cn("py-2", i === 0 && "text-left")}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

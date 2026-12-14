"use client";

import Link from "next/link";
import { Tabs } from "radix-ui";
import { calcGroups, calculators } from "@/content/calculators";
import { Calculator } from "./calculator";
import { asset } from "@/lib/assets";

/** Workspace: calculator index on the left (grouped), live calculator on the right. */
export function CalculatorTabs() {
  return (
    <Tabs.Root defaultValue={calculators[0].slug} orientation="vertical" className="grid gap-10 lg:grid-cols-[230px_1fr] lg:gap-16">
      <Tabs.List aria-label="Calculators" className="flex gap-1 overflow-x-auto border-b border-rule pb-3 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-b-0 lg:pb-0">
        {calcGroups.map((g) => (
          <div key={g} className="flex gap-1 lg:block lg:pb-6">
            <p className="eyebrow mb-2 hidden text-ink-3 lg:block">{g}</p>
            {calculators
              .filter((c) => c.group === g)
              .map((c) => (
                <Tabs.Trigger
                  key={c.slug}
                  value={c.slug}
                  className="shrink-0 whitespace-nowrap border-ink px-3 py-2 text-left text-[15px] text-ink-2 transition-colors hover:text-ink data-[state=active]:font-semibold data-[state=active]:text-ink lg:block lg:w-full lg:border-l lg:border-rule lg:py-2.5 lg:pl-4 lg:data-[state=active]:border-ink max-lg:data-[state=active]:bg-paper-2"
                >
                  {c.short}
                </Tabs.Trigger>
              ))}
          </div>
        ))}
      </Tabs.List>

      <div className="min-w-0">
        {calculators.map((c) => (
          <Tabs.Content key={c.slug} value={c.slug} className="focus-visible:outline-none">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl sm:text-4xl">{c.name}</h3>
                <p className="mt-2 max-w-xl text-ink-2">{c.intro}</p>
                <Link href={`/calculators/${c.slug}/`} className="mt-4 inline-block text-sm underline decoration-ink/30 underline-offset-[6px] hover:decoration-ink">
                  Open full page
                </Link>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/illustrations/calc/${c.illustration}.svg`)} alt="" width={200} height={150} loading="lazy" className="hidden h-32 w-auto xl:block" />
            </div>
            <Calculator slug={c.slug} />
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  );
}

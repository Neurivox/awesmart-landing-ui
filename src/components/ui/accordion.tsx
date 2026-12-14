"use client";

import { Accordion as A } from "radix-ui";

export function Accordion({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <A.Root type="single" collapsible className="border-t border-rule">
      {items.map((it, i) => (
        <A.Item key={it.q} value={`i${i}`} className="border-b border-rule">
          <A.Header>
            <A.Trigger className="group flex w-full items-baseline gap-5 py-6 text-left">
              <span className="numeric w-7 shrink-0 text-sm text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-display text-2xl leading-snug sm:text-[1.7rem]">{it.q}</span>
              <span aria-hidden className="relative h-4 w-4 shrink-0 self-center">
                <span className="absolute left-0 top-1/2 h-px w-full bg-ink" />
                <span className="absolute left-1/2 top-0 h-full w-px bg-ink transition-transform duration-300 group-data-[state=open]:scale-y-0" />
              </span>
            </A.Trigger>
          </A.Header>
          <A.Content className="overflow-hidden data-[state=closed]:animate-[acc-up_.25s_ease-out] data-[state=open]:animate-[acc-down_.3s_ease-out]">
            <p className="max-w-2xl pb-7 pl-12 text-ink-2">{it.a}</p>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}

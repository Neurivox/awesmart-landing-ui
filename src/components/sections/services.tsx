"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getCalculator } from "@/content/calculators";
import { serviceGroups, type ServiceGroup } from "@/content/home";
import { waLink } from "@/content/site";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

// Bento: widths alternate so the grid reads as editorial rather than four equal boxes.
const SPANS = ["lg:col-span-5", "lg:col-span-7", "lg:col-span-5", "lg:col-span-7"];

/**
 * One bento card per service line. Pick a pill (hover, focus or tap) and the artwork swaps.
 * Artwork cross-fades with opacity only, so the SVGs stay perfectly sharp.
 */
function Card({ group, index }: { group: ServiceGroup; index: number }) {
  const [active, setActive] = useState(0);
  const arts = Array.from(new Set(group.items.map((i) => i.art)));
  const current = group.items[active];
  const calc = current.calc ? getCalculator(current.calc) : undefined;

  return (
    <Reveal delay={(index % 2) * 0.1} className={cn("flex", SPANS[index])}>
      <article
        className={cn(
          "relative flex min-h-[27rem] w-full flex-col overflow-hidden rounded-[2rem] p-8 shadow-card transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgb(11_12_46/0.45)] sm:p-10",
          group.tone,
        )}
      >
        <div
          aria-hidden
          className="relative mx-auto mb-6 aspect-square w-2/3 max-w-[260px] sm:absolute sm:bottom-8 sm:right-8 sm:mx-0 sm:mb-0 sm:w-[42%] sm:max-w-[290px]"
        >
          {arts.map((art) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={art}
              src={asset(`/illustrations/${art}`)}
              alt=""
              width={300}
              height={300}
              loading="lazy"
              decoding="async"
              className={cn("absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-500", current.art === art ? "opacity-100" : "opacity-0")}
            />
          ))}
        </div>

        <div className="relative flex flex-1 flex-col sm:max-w-[52%]">
          <span className="numeric font-display text-5xl leading-none text-accent/40">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="mt-6 font-display text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">{group.title}</h3>
          <p className="mt-4 text-ink-2">{group.blurb}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${group.title} offerings`}>
            {group.items.map((it, i) => (
              <li key={it.name}>
                <button
                  type="button"
                  aria-pressed={active === i}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-left text-[13.5px] transition-colors duration-300",
                    active === i ? "border-ink bg-ink text-paper" : "border-ink/15 bg-white/60 text-ink-2 hover:border-ink hover:text-ink",
                  )}
                >
                  {it.name}
                </button>
              </li>
            ))}
          </ul>

          {/* short description of the selected sub-category; height is reserved so the card does not jump */}
          <div aria-live="polite" className="mt-6 min-h-[8.5rem] border-t border-ink/10 pt-5">
            <div key={current.name} className="fade-in">
              <p className="text-[15px] leading-relaxed text-ink">{current.desc}</p>
              {calc && (
                <Link href={`/calculators/${calc.slug}/`} className="group/calc mt-3 inline-flex items-center gap-1.5 text-sm text-ink-2 underline decoration-ink/25 underline-offset-4 hover:text-accent hover:decoration-accent">
                  Try the {calc.name} <ArrowRight size={14} className="transition-transform group-hover/calc:translate-x-0.5" />
                </Link>
              )}
            </div>
          </div>

          <a
            href={waLink(`Hi Awesmart, I'd like to talk to an expert about ${current.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-auto inline-flex items-center gap-2 pt-6 font-medium text-accent"
          >
            Talk to an expert
            <ArrowUpRight size={19} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export function Services() {
  return (
    <Section
      id="services"
      index="01"
      label="What we do"
      title={<>Everything your money needs, <em className="text-accent">under one roof</em>.</>}
      lead="Investing, loans and insurance from one team, so the advice always fits together."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {serviceGroups.map((g, i) => (
          <Card key={g.id} group={g} index={i} />
        ))}
      </div>
    </Section>
  );
}

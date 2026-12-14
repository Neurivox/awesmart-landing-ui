import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/home";
import { waLink } from "@/content/site";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { asset } from "@/lib/assets";

export function Services() {
  return (
    <Section
      id="services"
      index="01"
      label="What we do"
      title={<>Four ways we look after your <em className="text-accent">money</em>.</>}
      lead="One team for investing, borrowing, protecting and planning, so the advice always fits together."
    >
      <ul className="border-t border-rule">
        {services.map((s, i) => (
          <Reveal key={s.id} as="li" className="border-b border-rule">
            <a
              href={waLink(`Hi Awesmart, I'm interested in ${s.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative -mx-4 grid items-baseline gap-x-8 gap-y-3 px-4 py-9 transition-colors hover:bg-paper-2/70 lg:grid-cols-[64px_1.1fr_1.5fr_40px]"
            >
              <span className="numeric text-sm text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-[2rem] leading-tight sm:text-4xl">{s.title}</h3>
              <div>
                <p className="text-ink-2">{s.blurb}</p>
                <p className="mt-3 text-sm text-ink-3">{s.points.join("  ·  ")}</p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/illustrations/services/${s.illustration}.svg`)} alt="" width={200} height={150} loading="lazy" className="pointer-events-none absolute right-16 top-1/2 hidden h-40 w-auto -translate-y-1/2 translate-x-4 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 xl:block" />
              <ArrowUpRight className="hidden justify-self-end text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent lg:block" size={26} strokeWidth={1.5} />
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

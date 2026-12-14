import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/home";
import { waLink } from "@/content/site";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

// Bento layout: widths alternate so the grid reads as editorial rather than four equal boxes.
const CARDS = [
  { span: "lg:col-span-7", bg: "bg-accent-soft" },
  { span: "lg:col-span-5", bg: "bg-white" },
  { span: "lg:col-span-5", bg: "bg-white" },
  { span: "lg:col-span-7", bg: "bg-ivory-tint" },
];

export function Services() {
  return (
    <Section
      id="services"
      index="01"
      label="What we do"
      title={<>Four ways we look after your <em className="text-accent">money</em>.</>}
      lead="One team for investing, borrowing, protecting and planning, so the advice always fits together."
    >
      <ul className="grid gap-6 lg:grid-cols-12">
        {services.map((s, i) => (
          <Reveal key={s.id} as="li" delay={(i % 2) * 0.1} className={cn("flex", CARDS[i].span)}>
            <a
              href={waLink(`Hi Awesmart, I'm interested in ${s.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group relative flex min-h-[27rem] w-full flex-col overflow-hidden rounded-[2rem] p-8 shadow-card transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgb(11_12_46/0.45)] sm:p-10",
                CARDS[i].bg,
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(`/illustrations/services/${s.illustration}.svg`)}
                alt=""
                width={300}
                height={300}
                loading="lazy"
                decoding="async"
                className="mx-auto mb-6 h-auto w-2/3 max-w-[260px] sm:absolute sm:bottom-8 sm:right-8 sm:mx-0 sm:mb-0 sm:w-[44%] sm:max-w-[290px]"
              />
              <div className="relative flex flex-1 flex-col sm:max-w-[54%]">
                <span className="numeric font-display text-5xl leading-none text-accent/40">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">{s.title}</h3>
                <p className="mt-4 text-ink-2">{s.blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="rounded-full border border-ink/15 bg-white/60 px-3 py-1 text-[13px] text-ink-2">
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-8 font-medium text-accent">
                  {s.cta}
                  <ArrowUpRight size={19} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

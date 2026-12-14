import { ArrowRight, MessageCircle } from "lucide-react";
import { site, waLink } from "@/content/site";
import { formatINRCompact, sip } from "@/lib/finance";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroVisual } from "@/components/hero/hero-visual";

const demo = formatINRCompact(sip(10_000, 12, 15).at(-1)!.value);

const facts = [
  { k: `${site.ratings.google.score} / 5`, v: `${site.ratings.google.count} Google reviews` },
  { k: "30+ years", v: "combined advisor experience" },
  { k: "2,000+", v: "clients guided across India" },
];

export function Hero() {
  return (
    <section className="pt-[72px]">
      <Container className="grid items-center gap-8 pb-20 pt-14 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-20">
        <div>
          <p className="eyebrow rise text-ink-2" style={{ "--d": "0s" } as React.CSSProperties}>
            Awesmart · Bengaluru · AMFI {site.arn}
          </p>
          <h1 className="rise mt-7 font-display text-[3.1rem] leading-[0.98] tracking-tight text-balance sm:text-7xl lg:text-[5.6rem]" style={{ "--d": "0.08s" } as React.CSSProperties}>
            Financial advice you can <em className="text-accent">understand</em>, and trust.
          </h1>
          <p className="rise mt-8 max-w-lg text-lg text-ink-2 text-pretty sm:text-xl" style={{ "--d": "0.2s" } as React.CSSProperties}>
            Mutual funds, loans and insurance, planned around your goals by advisors with three decades of combined experience.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--d": "0.32s" } as React.CSSProperties}>
            <Button href={waLink()} size="lg">
              <MessageCircle size={19} /> Talk to an advisor
            </Button>
            <Button href="#calculators" variant="link">
              Try a calculator <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        <div className="rise relative mx-auto w-full max-w-[560px]" style={{ "--d": "0.25s" } as React.CSSProperties}>
          <div className="relative aspect-square w-full">
            <HeroVisual />
          </div>
          <figure className="mt-4 max-w-[15.5rem] rounded-2xl rounded-bl-sm border border-rule bg-white px-5 py-4 shadow-[0_18px_40px_-24px_rgb(20_21_43/0.35)] sm:absolute sm:-bottom-10 sm:-left-12 sm:mt-0">
            <p className="text-[13px] leading-snug text-ink-2">₹10,000 a month, for 15 years, could become</p>
            <p className="numeric mt-1 font-display text-4xl leading-none">{demo}</p>
            <p className="mt-2 text-[11px] text-ink-3">Illustrative at 12% p.a. Not a guarantee.</p>
          </figure>
        </div>
      </Container>

      <Container>
        <dl className="rise grid grid-cols-1 border-t border-rule sm:grid-cols-3" style={{ "--d": "0.5s" } as React.CSSProperties}>
          {facts.map((f, i) => (
            <div key={f.k} className={`flex items-baseline gap-4 py-6 ${i ? "sm:border-l sm:border-rule sm:pl-8" : ""}`}>
              <dt className="numeric font-display text-3xl">{f.k}</dt>
              <dd className="text-sm text-ink-2">{f.v}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

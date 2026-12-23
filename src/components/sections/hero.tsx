import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { site, waLink } from "@/content/site";
import { formatINRCompact, sip } from "@/lib/finance";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroVisual } from "@/components/hero/hero-visual";

const demo = formatINRCompact(sip(10_000, 12, 15).at(-1)!.value);
const d = (s: string) => ({ "--d": s }) as React.CSSProperties;

const credentials = [
  { k: `${site.ratings.google.score} / 5`, v: `${site.ratings.google.count} Google reviews` },
  { k: "30+ years", v: "combined advisor experience" },
  { k: "2,000+", v: "clients guided across India" },
  { k: site.arn, v: "AMFI-registered distributor" },
];

export function Hero() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-night pt-[76px] text-paper">
        <div aria-hidden className="noise absolute inset-0 -z-10 opacity-[0.07]" />
        <div aria-hidden className="absolute -right-24 top-0 -z-10 h-[46rem] w-[46rem] rounded-full bg-accent/45 blur-[140px]" />
        <div aria-hidden className="absolute -left-40 bottom-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#5bf2ad]/10 blur-[140px]" />

        <Container className="grid items-center gap-14 pb-40 pt-12 lg:grid-cols-[1.08fr_1fr] lg:pb-44 lg:pt-16">
          <div>
            <p className="eyebrow rise flex items-center gap-3 text-paper/70" style={d("0s")}>
              <span className="h-px w-8 bg-gold" /> AMFI-registered Mutual Fund Distributor
            </p>
            <h1
              className="rise mt-6 font-display text-[3.3rem] leading-[0.96] tracking-tight text-balance sm:text-7xl lg:text-[5.4rem]"
              style={d("0.08s")}
            >
              Financial advice you can <em className="text-gold-soft">understand</em>, and trust.
            </h1>
            <p className="rise mt-7 font-display text-3xl text-gold-soft sm:text-4xl" style={d("0.18s")}>
              Investments, Loans &amp; Insurance
            </p>
            <p className="rise mt-4 max-w-lg text-lg leading-relaxed text-paper/70 text-pretty sm:text-xl" style={d("0.22s")}>
              Planned around your goals by advisors with three decades of combined experience.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={d("0.32s")}>
              <Button href={waLink()} variant="gold" size="lg">
                <MessageCircle size={19} /> Talk to an expert
              </Button>
              <Button href="#calculators" variant="link" className="text-paper">
                Try a calculator <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
            <p className="rise mt-9 flex items-center gap-2.5 text-sm text-paper/55" style={d("0.45s")}>
              <ShieldCheck size={17} className="text-gold" /> AMFI registered · {site.arn} · No hidden charges, no pressure
            </p>
          </div>

          <div className="rise relative mx-auto w-full max-w-[560px]" style={d("0.25s")}>
            <div className="relative aspect-square w-full">
              {/* orbit rings + ivory disc: gives the illustration a premium stage */}
              <div aria-hidden className="absolute -inset-[7%] rounded-full border border-white/10" />
              <div aria-hidden className="absolute -inset-[1%] rounded-full border border-gold/30" />
              <div aria-hidden className="absolute inset-[5%] rounded-full bg-paper shadow-[0_40px_120px_-30px_rgb(0_0_0/0.7),inset_0_-30px_60px_-30px_rgb(74_66_196/0.18)]" />
              <div className="absolute inset-[9%]">
                <HeroVisual />
              </div>
            </div>
            <figure className="mt-6 max-w-[15.5rem] rounded-2xl border border-white/10 bg-white px-5 py-4 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] sm:absolute sm:-bottom-8 sm:-left-10 sm:mt-0">
              <p className="text-[13px] leading-snug text-ink-2">₹10,000 a month, for 15 years, could become</p>
              <p className="numeric mt-1 font-display text-4xl leading-none">{demo}</p>
              <p className="mt-2 text-[11px] text-ink-3">Illustrative at 12% p.a. Not a guarantee.</p>
            </figure>
          </div>
        </Container>
      </section>

      {/* credentials card: overlaps the hero edge */}
      <div className="relative z-10 -mt-20 sm:-mt-24">
        <Container>
          <dl
            className="rise grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-rule shadow-[0_40px_90px_-40px_rgb(11_12_46/0.55)] lg:grid-cols-4"
            style={d("0.5s")}
          >
            {credentials.map((c) => (
              <div key={c.v} className="bg-white px-6 py-7 sm:px-9 sm:py-9">
                <dt className="numeric font-display text-3xl leading-none sm:text-[2.6rem]">{c.k}</dt>
                <dd className="mt-3 text-sm text-ink-2">{c.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </>
  );
}

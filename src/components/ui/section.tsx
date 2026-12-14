import { cn } from "@/lib/cn";
import { Container } from "./container";
import { Reveal, Rule } from "./reveal";

type Tone = "paper" | "tint" | "night" | "indigo";

const TONES: Record<Tone, { wrap: string; dark: boolean }> = {
  paper: { wrap: "", dark: false },
  tint: { wrap: "bg-paper-2", dark: false },
  night: { wrap: "relative isolate overflow-hidden bg-night text-paper", dark: true },
  indigo: { wrap: "relative isolate overflow-hidden bg-[linear-gradient(135deg,#3b34a0_0%,#1a1a63_55%,#0b0c2e_100%)] text-paper", dark: true },
};

/** Numbered editorial section: hairline, "01 / Label" on the left, headline on the right. */
export function Section({
  id,
  index,
  label,
  title,
  lead,
  tone = "paper",
  className,
  children,
}: {
  id?: string;
  index?: string;
  label?: string;
  title?: React.ReactNode;
  lead?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  const { wrap, dark } = TONES[tone];
  return (
    <section id={id} className={cn("scroll-mt-16 py-24 sm:py-32", wrap, className)}>
      {dark && (
        <>
          <div aria-hidden className="noise pointer-events-none absolute inset-0 -z-10 opacity-[0.06]" />
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-accent/30 blur-[120px]" />
        </>
      )}
      <Container>
        {(title || label) && (
          <>
            <Rule className={dark ? "!bg-white/15" : ""} />
            <div className="grid gap-6 pb-14 pt-6 sm:pb-20 lg:grid-cols-[1fr_2.2fr]">
              <p className={cn("eyebrow", dark ? "text-paper/60" : "text-ink-2")}>
                {index && <span className={cn("mr-3", dark ? "text-gold" : "text-accent")}>{index}</span>}
                {label}
              </p>
              <Reveal>
                {title && <h2 className="max-w-3xl font-display text-[2.6rem] leading-[1.03] tracking-tight text-balance sm:text-6xl lg:text-7xl">{title}</h2>}
                {lead && <p className={cn("mt-6 max-w-xl text-lg text-pretty", dark ? "text-paper/70" : "text-ink-2")}>{lead}</p>}
              </Reveal>
            </div>
          </>
        )}
        {children}
      </Container>
    </section>
  );
}

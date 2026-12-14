import { cn } from "@/lib/cn";
import { Container } from "./container";
import { Reveal, Rule } from "./reveal";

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
  tone?: "paper" | "night";
  className?: string;
  children: React.ReactNode;
}) {
  const night = tone === "night";
  return (
    <section id={id} className={cn("scroll-mt-16 py-24 sm:py-32", night && "bg-night text-paper", className)}>
      <Container>
        {(title || label) && (
          <>
            <Rule className={night ? "!bg-white/15" : ""} />
            <div className="grid gap-6 pb-14 pt-6 sm:pb-20 lg:grid-cols-[1fr_2.2fr]">
              <p className={cn("eyebrow", night ? "text-paper/60" : "text-ink-2")}>
                {index && <span className={cn("mr-3", night ? "text-[#aeaaff]" : "text-accent")}>{index}</span>}
                {label}
              </p>
              <Reveal>
                {title && <h2 className="max-w-3xl font-display text-[2.5rem] leading-[1.05] tracking-tight text-balance sm:text-6xl">{title}</h2>}
                {lead && <p className={cn("mt-6 max-w-xl text-lg text-pretty", night ? "text-paper/70" : "text-ink-2")}>{lead}</p>}
              </Reveal>
            </div>
          </>
        )}
        {children}
      </Container>
    </section>
  );
}

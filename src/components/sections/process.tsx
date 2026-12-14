import { process } from "@/content/home";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function Process() {
  return (
    <Section
      id="process"
      index="03"
      label="How it works"
      title={<>From first call to <em className="text-accent">first SIP</em>, in four steps.</>}
      lead="No jargon, no pressure, and no product before the plan."
    >
      <ol className="grid border-t border-rule md:grid-cols-2 lg:grid-cols-4">
        {process.map((p, i) => (
          <Reveal key={p.title} as="li" delay={i * 0.08} className="border-b border-rule py-9 md:pr-8 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:px-8 lg:first:pl-0">
            <span className="numeric font-display text-7xl leading-none text-accent">{i + 1}</span>
            <h3 className="mt-8 font-display text-3xl">{p.title}</h3>
            <p className="mt-3 text-ink-2">{p.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

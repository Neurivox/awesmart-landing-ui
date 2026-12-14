import { faqs } from "@/content/home";
import { Accordion } from "@/components/ui/accordion";
import { JsonLd } from "@/components/json-ld";
import { Section } from "@/components/ui/section";

export function Faq() {
  return (
    <Section id="faq" index="06" label="FAQ" title={<>Straight answers to <em className="text-accent">common</em> questions.</>}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_2.2fr]">
        <span aria-hidden className="hidden lg:block" />
        <Accordion items={faqs} />
      </div>
    </Section>
  );
}

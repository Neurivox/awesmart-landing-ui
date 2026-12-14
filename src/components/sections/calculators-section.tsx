import { Section } from "@/components/ui/section";
import { CalculatorTabs } from "./calculator-tabs";

export function CalculatorsSection() {
  return (
    <Section
      id="calculators"
      index="02"
      label="Calculators"
      title={<>Put numbers on <em className="text-accent">every</em> goal.</>}
      lead="Eleven free calculators for investing, life goals and loans. Move a slider, see the answer. Nothing is saved or sent anywhere."
    >
      <CalculatorTabs />
    </Section>
  );
}

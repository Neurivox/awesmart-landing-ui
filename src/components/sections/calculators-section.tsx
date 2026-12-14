import { Section } from "@/components/ui/section";
import { CalculatorTabs } from "./calculator-tabs";

export function CalculatorsSection() {
  return (
    <Section
      id="calculators"
      index="02"
      label="Calculators"
      tone="night"
      title={<>Put numbers on <em className="text-gold-soft">every</em> goal.</>}
      lead="Eleven free calculators for investing, life goals and loans. Move a slider, see the answer. Nothing is saved or sent anywhere."
    >
      {/* the ivory panel floats on the dark band */}
      <div className="rounded-[2rem] bg-paper p-6 text-ink shadow-[0_50px_120px_-40px_rgb(0_0_0/0.7)] sm:p-10 lg:p-14">
        <CalculatorTabs />
      </div>
    </Section>
  );
}

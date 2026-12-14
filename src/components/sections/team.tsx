import { credentials, team } from "@/content/team";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function Team() {
  return (
    <Section
      id="team"
      index="04"
      label="The people"
      title={<>Real people, <em className="text-accent">accountable</em> for your plan.</>}
      lead="Bankers, product builders and sales leaders who chose to make financial guidance simpler and fairer."
    >
      <ul className="grid gap-x-10 gap-y-14 md:grid-cols-3">
        {team.map((p, i) => (
          <Reveal key={p.name} as="li" delay={i * 0.1}>
            <div className="group aspect-[4/5] overflow-hidden bg-paper-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.photo} alt={`${p.name}, ${p.role}`} width={245} height={300} loading="lazy" className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
            </div>
            <h3 className="mt-6 font-display text-3xl">{p.name}</h3>
            <p className="eyebrow mt-1 text-accent">{p.role}</p>
            <p className="mt-4 text-ink-2">{p.bio}</p>
          </Reveal>
        ))}
      </ul>

      <div className="mt-24 grid gap-8 border-t border-rule pt-10 lg:grid-cols-[1fr_2.2fr]">
        <h3 className="eyebrow text-ink-2">Registered and verifiable</h3>
        <div>
          <p className="max-w-xl text-ink-2">Awesmart Internet Pvt. Ltd. is an AMFI-registered mutual fund distributor. Our documents are public. Open them and check.</p>
          <ul className="mt-8 flex flex-wrap gap-8">
            {credentials.map((c) => (
              <li key={c.file}>
                <a href={c.file} target="_blank" rel="noopener noreferrer" className="group block w-40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.file} alt={c.title} width={160} height={226} loading="lazy" className="aspect-[3/4] w-full border border-rule object-cover object-top transition-shadow duration-300 group-hover:shadow-[0_18px_40px_-20px_rgb(20_21_43/0.4)]" />
                  <span className="mt-3 block text-sm underline decoration-ink/30 underline-offset-4 group-hover:decoration-ink">{c.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

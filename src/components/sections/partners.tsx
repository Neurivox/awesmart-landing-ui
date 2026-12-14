import { partnerGroups } from "@/content/home";
import sizes from "@/content/partner-sizes.json";
import { Container } from "@/components/ui/container";
import { asset } from "@/lib/assets";

export function Partners() {
  return (
    <section aria-labelledby="partners-h" className="bg-paper-2 py-20 sm:py-28">
      <Container>
        <h2 id="partners-h" className="eyebrow mb-8 text-ink-2">Our panel of fund houses, insurers and lenders</h2>
        <div className="space-y-10">
          {partnerGroups.map((g) => (
            <div key={g.title}>
              <h3 className="mb-3 font-display text-2xl">{g.title}</h3>
              <ul className="grid grid-cols-3 border-l border-t border-rule sm:grid-cols-5 lg:grid-cols-9">
                {g.items.map((p) => {
                  const [w, h] = (sizes as Record<string, number[]>)[p.file];
                  // Source logos are small; scale them up a little, capped so squares and wordmarks feel balanced.
                  const width = Math.round(Math.min(w * 1.35, 118, (h ? 52 * (w / h) : 118)));
                  return (
                  <li key={p.file} className="grid h-24 place-items-center border-b border-r border-rule bg-white p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(`/partners/${p.file}.webp`)} alt={p.name} width={w} height={h} loading="lazy" style={{ width }} className="h-auto" />
                  </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

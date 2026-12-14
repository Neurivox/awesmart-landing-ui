import Link from "next/link";
import { calculators } from "@/content/calculators";
import { nav, site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer className="bg-night pb-10 text-paper/70">
      <Container>
        <div className="grid gap-12 border-t border-white/15 pt-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              Founded on the belief that financial education is a human right. We help every individual build the guidance and the plan to become financially independent.
            </p>
          </div>
          <FooterCol title="Explore" links={nav.map((n) => ({ label: n.label, href: n.href }))} />
          <FooterCol title="Calculators" links={calculators.map((c) => ({ label: c.name, href: `/calculators/${c.slug}/` }))} cols />
        </div>

        <div className="mt-14 border-t border-white/15 pt-8 text-xs leading-relaxed text-paper/50">
          <p className="mb-2 font-semibold text-paper/70">Mutual fund disclaimer</p>
          <p className="max-w-4xl">
            Mutual fund investments are subject to market risks. Please read the scheme information and other related documents carefully before investing. Past performance is not indicative of future returns. Calculators on this site are illustrations based on assumed rates and are not a guarantee of returns. {site.legalName} is an AMFI-registered mutual fund distributor ({site.arn}). Insurance is the subject matter of solicitation. Loan approvals and terms are at the sole discretion of the lending institution.
          </p>
          <p className="mt-6">© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links, cols }: { title: string; links: { label: string; href: string }[]; cols?: boolean }) {
  return (
    <div>
      <h3 className="eyebrow mb-4 text-paper">{title}</h3>
      <ul className={`gap-x-8 space-y-2 text-sm ${cols ? "sm:columns-2" : ""}`}>
        {links.map((l) => (
          <li key={l.href} className="break-inside-avoid"><Link href={l.href} className="hover:text-paper">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

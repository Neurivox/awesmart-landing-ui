import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { calculators, getCalculator } from "@/content/calculators";
import { site } from "@/content/site";
import { Calculator } from "@/components/sections/calculator";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/ui/container";
import { asset, BASE_PATH } from "@/lib/assets";

type Params = { slug: string };

export const dynamicParams = false;
export const generateStaticParams = () => calculators.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const def = getCalculator((await params).slug);
  if (!def) return {};
  return {
    title: def.seoTitle,
    description: def.seoDescription,
    alternates: { canonical: `${BASE_PATH}/calculators/${def.slug}/` },
    openGraph: { title: def.seoTitle, description: def.seoDescription, url: `${BASE_PATH}/calculators/${def.slug}/` },
  };
}

export default async function CalculatorPage({ params }: { params: Promise<Params> }) {
  const def = getCalculator((await params).slug);
  if (!def) notFound();
  const others = calculators.filter((c) => c.slug !== def.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              name: def.name,
              description: def.seoDescription,
              url: `${site.url}/calculators/${def.slug}/`,
              applicationCategory: "FinanceApplication",
              operatingSystem: "Any",
              offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
              publisher: { "@id": `${site.url}/#org` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: def.name, item: `${site.url}/calculators/${def.slug}/` },
              ],
            },
          ],
        }}
      />
      <Header />
      <main className="pt-[72px]">
        <Container className="pb-24 pt-14 sm:pt-20">
          <nav aria-label="Breadcrumb" className="eyebrow mb-8 text-ink-2">
            <Link href="/" className="hover:text-ink">Home</Link> <span className="mx-2 text-ink-3">/</span> <Link href="/#calculators" className="hover:text-ink">Calculators</Link>
          </nav>
          <div className="flex items-end justify-between gap-10">
            <div>
              <h1 className="max-w-4xl font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl">{def.name}</h1>
              <p className="mt-6 max-w-2xl text-lg text-ink-2 sm:text-xl">{def.intro}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/illustrations/calc/${def.illustration}.svg`)} alt="" width={280} height={210} className="hidden h-52 w-auto lg:block" />
          </div>

          <div className="mt-14 border-t border-rule pt-12">
            <Calculator slug={def.slug} />
          </div>

          <div className="mt-24 grid gap-8 border-t border-rule pt-10 lg:grid-cols-[1fr_2.2fr]">
            <h2 className="eyebrow text-ink-2">About this calculator</h2>
            <p className="max-w-2xl text-lg text-ink-2">{def.about}</p>
          </div>

          <div className="mt-16 grid gap-8 border-t border-rule pt-10 lg:grid-cols-[1fr_2.2fr]">
            <h2 className="eyebrow text-ink-2">More calculators</h2>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {others.map((c) => (
                <li key={c.slug} className="border-b border-rule">
                  <Link href={`/calculators/${c.slug}/`} className="group flex items-center justify-between py-4 font-display text-2xl hover:text-accent">
                    {c.name} <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

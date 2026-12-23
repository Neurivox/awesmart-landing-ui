import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { site } from "@/content/site";
import { team } from "@/content/team";
import { JsonLd } from "@/components/json-ld";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";
import { asset, BASE_PATH } from "@/lib/assets";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(new URL(site.url).origin), // origin only; sub-path comes from BASE_PATH below
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "AMFI registered mutual fund distributor",
    "financial services Bengaluru",
    "PMS AIF SIF bonds stocks",
    "MSME loans",
    "overdraft facility",
    "mutual fund distributor",
    "SIP investment",
    "home loan assistance",
    "loan against property",
    "term insurance",
    "financial planning",
    "Awesmart",
  ],
  alternates: { canonical: `${BASE_PATH}/` },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: `${BASE_PATH}/`,
    locale: "en_IN",
    images: [{ url: asset("/og.png"), width: 1200, height: 630, alt: "Awesmart — Your money, in trusted hands." }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [asset("/og.png")] },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = { themeColor: "#f7f5ef", width: "device-width", initialScale: 1 };

const org = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "@id": `${site.url}/#org`,
  name: "Awesmart - Premium Financial Services",
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/brand/logo.webp`,
  image: `${site.url}/brand/logo.webp`,
  description: site.description,
  slogan: site.tagline,
  email: site.email,
  telephone: site.phones[0].tel,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: { "@type": "Country", name: "India" },
  sameAs: [site.links.linkedin],
  employee: team.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role })),
  makesOffer: ["Mutual Funds", "PMS", "AIF", "SIF", "Bonds", "Stocks", "Home Loans and Balance Transfers", "Loan Against Property", "Personal and Business Loans", "MSME Loans", "Overdraft Facilities", "Insurance", "Goal Planning"].map((n) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: n },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <JsonLd data={org} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

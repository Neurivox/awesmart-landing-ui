export const site = {
  name: "Awesmart",
  legalName: "Awesmart Internet Pvt. Ltd.",
  tagline: "Let's talk money",
  title: "Awesmart — AMFI-registered Mutual Fund Distributor | Investments, Loans & Insurance",
  description:
    "Awesmart is an AMFI-registered Mutual Fund Distributor in Bengaluru. Invest in Mutual Funds, PMS, AIF, SIF, Bonds and Stocks, get Home, LAP, Personal, Business and MSME Loans, protect your family with Insurance, and plan every life goal. 5.0★ on Google.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.awesmart.com",
  arn: "ARN-121789",
  email: "reachus@awesmart.com",
  phones: [
    { display: "+91 96206 57836", tel: "+919620657836" },
    { display: "+91 95130 43210", tel: "+919513043210" },
  ],
  whatsapp: "919620657836",
  address: {
    street: "S215, Manipal Center, South Block 47, Dickenson Rd",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560042",
    country: "IN",
  },
  hours: "Mon–Sat, 10 AM – 6 PM",
  ratings: {
    google: { score: "5.0", count: 219 },
    justdial: { score: "4.9", count: 223 },
  },
  links: {
    linkedin: "https://www.linkedin.com/company/awesmart",
    login: "https://www.awesmart.com",
  },
} as const;

export const waLink = (text = "Hi Awesmart, I'd like to talk about my finances.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Calculators", href: "/#calculators" },
  { label: "How it works", href: "/#process" },
  { label: "Team", href: "/#team" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
] as const;

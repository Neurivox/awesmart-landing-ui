import { asset } from "@/lib/assets";
export interface ServiceItem {
  name: string;
  /** One or two plain sentences shown when the item is selected. */
  desc: string;
  /** Artwork shown while this item is selected, relative to /illustrations. */
  art: string;
  /** Optional calculator slug that fits this item. */
  calc?: string;
}

export interface ServiceGroup {
  id: string;
  title: string;
  blurb: string;
  tone: string; // tailwind background for the card
  items: ServiceItem[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: "investing",
    title: "Investing",
    blurb: "Build wealth across asset classes with one team, from your first SIP to alternative investments.",
    tone: "bg-accent-soft",
    items: [
      {
        name: "Mutual Funds",
        desc: "Professionally managed funds across equity, debt and hybrid. Start with a SIP and add lump sums when you can.",
        art: "services/mutual-funds.svg",
        calc: "sip-calculator",
      },
      {
        name: "PMS",
        desc: "Portfolio Management Services: a stock portfolio managed individually for you, suited to larger investment amounts.",
        art: "services/stocks.svg",
      },
      {
        name: "AIF",
        desc: "Alternative Investment Funds: private equity, credit and real-estate strategies beyond traditional funds, for experienced investors.",
        art: "services/stocks.svg",
      },
      {
        name: "SIF",
        desc: "Specialised Investment Funds: a newer category between mutual funds and PMS, with more flexible investment strategies.",
        art: "services/stocks.svg",
      },
      {
        name: "Bonds",
        desc: "Government and corporate bonds for regular income, and to balance the risk in the rest of your portfolio.",
        art: "services/stocks.svg",
      },
      {
        name: "Stocks",
        desc: "Direct equity in listed companies, chosen to fit your goals, risk appetite and time horizon.",
        art: "services/stocks.svg",
      },
    ],
  },
  {
    id: "loans",
    title: "Loans",
    blurb: "We compare offers across leading banks and NBFCs so you get the right deal, not just the first one.",
    tone: "bg-white",
    items: [
      {
        name: "Home Loans & Balance Transfers",
        desc: "Buy or build your home at a competitive rate, or move an existing loan to a lower rate and cut your EMI.",
        art: "loans/home-loan.svg",
        calc: "emi-calculator",
      },
      {
        name: "Loan Against Property",
        desc: "Raise funds against your residential or commercial property for large needs, usually at lower rates than unsecured loans.",
        art: "loans/loan-against-property.svg",
        calc: "emi-calculator",
      },
      {
        name: "Personal Loans & Business Loans",
        desc: "Quick funds for personal needs, or capital to grow your business, with offers compared across lenders.",
        art: "loans/personal-loan.svg",
        calc: "emi-calculator",
      },
      {
        name: "MSME Loans",
        desc: "Working-capital and growth finance for micro, small and medium enterprises, including term loans.",
        art: "loans/business-loan.svg",
        calc: "emi-calculator",
      },
      {
        name: "Overdraft Facilities",
        desc: "A flexible credit line against your assets or business account. Draw what you need and pay interest only on what you use.",
        art: "services/loans.svg",
      },
    ],
  },
  {
    id: "insurance",
    title: "Insurance",
    blurb: "Protect the people and things that matter with cover that fits your life and your budget.",
    tone: "bg-white",
    items: [
      {
        name: "Life Insurance",
        desc: "Term and life cover that protects your family's income and goals if you are not around.",
        art: "insurance/life.svg",
      },
      {
        name: "Health Insurance",
        desc: "Cover for hospital and medical costs, so a health event does not drain your savings.",
        art: "insurance/health.svg",
      },
      {
        name: "General Insurance",
        desc: "Protect your car, home, travel and business assets against loss and damage.",
        art: "insurance/general.svg",
      },
    ],
  },
  {
    id: "goals",
    title: "Goal Planning",
    blurb: "Retirement, a child's education, a wedding, an emergency fund. Every goal gets a number and a plan.",
    tone: "bg-ivory-tint",
    items: [
      {
        name: "Retirement",
        desc: "Work out the corpus you need after inflation, and the monthly SIP that builds it.",
        art: "calc/Retirement.svg",
        calc: "retirement-calculator",
      },
      {
        name: "Child Education",
        desc: "See what higher education will cost by the time your child gets there, and how much to save each month.",
        art: "calc/Education.svg",
        calc: "education-calculator",
      },
      {
        name: "Wedding",
        desc: "Spread the cost of a wedding over the years instead of taking on a loan at the end.",
        art: "calc/Marriage.svg",
        calc: "wedding-calculator",
      },
      {
        name: "Dream Goals",
        desc: "A house, a car, a sabbatical. Put a price and a date on it and see the monthly commitment.",
        art: "calc/AspireBig.svg",
        calc: "dream-goal-calculator",
      },
      {
        name: "Wealth Creation",
        desc: "Combine a lump sum with a monthly SIP and see what it could grow into over time.",
        art: "calc/GetWealthy.svg",
        calc: "wealth-creation-calculator",
      },
      {
        name: "Emergency Fund",
        desc: "Size the safety net for job loss or illness, and how much to set aside every month to build it.",
        art: "calc/Emergency.svg",
        calc: "emergency-fund-calculator",
      },
    ],
  },
];

export const process = [
  { title: "Talk to us", body: "Share your goals in a no-pressure conversation. We listen first and never push products." },
  { title: "Get your plan", body: "An experienced advisor builds a tailor-made plan with the right selection of funds or loan." },
  { title: "Invest with ease", body: "Paperless, hassle-free onboarding. Most investors are up and running within minutes." },
  { title: "Track your progress", body: "See your portfolio on web or mobile anytime, and talk to a real person whenever you need." },
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  photo: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Amit Sahoo",
    role: "Program Director, TCS, Bangalore",
    quote:
      "They helped me transfer my home loan to another institution at a much lower rate, then guided me to start investing in mutual funds systematically.",
    photo: asset("/people/amit_sahoo.webp"),
  },
  {
    name: "K.J. Vari",
    role: "Founder Principal, The Modern School, Delhi",
    quote:
      "I am one of the first few investors through the company. My confidence strengthened as a result of the deft handling of my assets.",
    photo: asset("/people/kj_vari.webp"),
  },
  {
    name: "E.S. Aditya Sagar",
    role: "Director, Geethanjali Group of Institutions",
    quote:
      "Working with Awesmart was as comfortable as working with a member of your extended family. They promised what they could deliver, and delivered what they assured.",
    photo: asset("/people/aditya_sagar.webp"),
  },
  {
    name: "Vasant Sundaram",
    role: "Owner, The Wings Travel Agency, Bangalore",
    quote: "You folks at Awesmart are really smart when it comes to finance. We are happy that we and our funds are in safe hands.",
    photo: asset("/people/vasant_sundaram.webp"),
  },
  {
    name: "Abhishek Dash",
    role: "Scientist, ISRO, Hassan",
    quote: "With immense expertise and experience, Awesmart is the place to start investing intelligently. The people are motivated and professional.",
    photo: asset("/people/abhishek_dash.webp"),
  },
  {
    name: "Ankit Kedia",
    role: "Senior Recruiter, Dell Technologies, Singapore",
    quote: "I am a delighted customer by the service standards offered, and a peaceful investor by the way it is planned and executed.",
    photo: asset("/people/ankit_kedia.webp"),
  },
];

export const partnerGroups = [
  {
    title: "Mutual funds and insurance",
    items: [
      ["Axis Mutual Fund", "axis-mf"], ["HDFC Mutual Fund", "hdfc-mf"], ["ICICI Prudential Mutual Fund", "icici-prudential-mf"],
      ["SBI Mutual Fund", "sbi-mf"], ["Birla Sun Life Mutual Fund", "birla-sun-life-mf"], ["Franklin Templeton", "franklin-templeton"],
      ["DSP Mutual Fund", "dsp-mf"], ["Canara Robeco", "canara-robeco-mf"], ["L&T Mutual Fund", "lt-mf"],
      ["Principal Mutual Fund", "principal-mf"], ["Reliance Mutual Fund", "reliance-mf"], ["HDFC Life", "hdfc-life"],
      ["ICICI Prudential Life", "icici-prudential-life"], ["HDFC Ergo", "hdfc-ergo"], ["ICICI Lombard", "icici-lombard"],
      ["Star Health", "star-health"], ["Tata AIG", "tata-aig"], ["Religare", "religare"],
    ],
  },
  {
    title: "Banks and lenders",
    items: [
      ["HDFC Bank", "hdfc-bank"], ["ICICI Bank", "icici-bank"], ["Axis Bank", "axis-bank"], ["Kotak Mahindra Bank", "kotak"],
      ["IDFC First Bank", "idfc-first-bank"], ["Yes Bank", "yes-bank"], ["RBL Bank", "rbl-bank"], ["Standard Chartered", "standard-chartered"],
      ["HSBC", "hsbc"], ["Citibank", "citibank"], ["DBS", "dbs"], ["Deutsche Bank", "deutsche-bank"],
      ["Tata Capital", "tata-capital"], ["Aditya Birla Capital", "aditya-birla-capital"], ["IIFL", "iifl"], ["Piramal Housing Finance", "piramal-housing"],
      ["Indiabulls Home Loans", "indiabulls-home-loans"], ["HDB Financial Services", "hdb-financial"], ["Fullerton India", "fullerton-india"],
    ],
  },
].map((g) => ({ title: g.title, items: g.items.map(([name, file]) => ({ name, file })) }));

export const faqs = [
  {
    q: "What is a SIP and how much do I need to start?",
    a: "A Systematic Investment Plan (SIP) lets you invest a fixed amount in mutual funds every month. You can start with a modest monthly amount and increase it over time with a step-up SIP.",
  },
  {
    q: "Are mutual fund returns guaranteed?",
    a: "No. Mutual fund investments are subject to market risks and past performance is not indicative of future returns. Our calculators show illustrations based on an assumed rate, not a promise.",
  },
  {
    q: "What can I invest in through Awesmart?",
    a: "Mutual Funds, PMS, AIF, SIF, Bonds and Stocks. An advisor helps you choose what fits your goals, risk appetite and time horizon.",
  },
  {
    q: "Which loans can Awesmart help me with?",
    a: "Home Loans and Balance Transfers, Loan Against Property, Personal Loans and Business Loans, MSME Loans and Overdraft Facilities, by comparing offers from leading banks and NBFCs.",
  },
  {
    q: "Can you help me choose between term, health and general insurance?",
    a: "Yes. We look at your family, dependants and existing cover, then recommend the protection you actually need — nothing more.",
  },
  {
    q: "How do I get started?",
    a: "Message us on WhatsApp, call us, or fill in the short form on this page. An advisor will reach out to understand your goals and suggest a plan.",
  },
  {
    q: "Where is Awesmart located?",
    a: "Our office is at S215, Manipal Center, Dickenson Road, Bengaluru 560042. We serve clients across India online.",
  },
] as const;

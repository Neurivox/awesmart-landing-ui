import { asset } from "@/lib/assets";
export interface Service {
  id: string;
  illustration: string;
  title: string;
  blurb: string;
  points: string[];
  cta: string;
}

export const services: Service[] = [
  {
    id: "invest",
    illustration: "mutual-funds",
    title: "Mutual Fund Investing",
    blurb: "A goal-based portfolio, picked with you and tracked for you. Start with SIPs, add lump sums when you can.",
    points: ["SIP, step-up SIP and lump sum", "Paperless onboarding", "Portfolio reports anytime"],
    cta: "Plan my investments",
  },
  {
    id: "loans",
    illustration: "loans",
    title: "Loan Assistance",
    blurb: "We compare offers across leading banks and NBFCs so you get the right deal, not just the first one.",
    points: ["Home & balance transfer", "Loan against property", "Personal & business loans"],
    cta: "Find my best loan",
  },
  {
    id: "insurance",
    illustration: "insurance",
    title: "Risk & Insurance",
    blurb: "Protect the people and things that matter with cover that fits your life and your budget.",
    points: ["Term insurance", "Health insurance", "General insurance"],
    cta: "Protect my family",
  },
  {
    id: "goals",
    illustration: "stocks",
    title: "Goal Planning",
    blurb: "Retirement, a child's education, a wedding, an emergency fund — every goal gets a number and a plan.",
    points: ["Retirement & wealth", "Education & wedding", "Emergency corpus"],
    cta: "Plan a goal",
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
    q: "Which loans can Awesmart help me with?",
    a: "We assist with home loans and balance transfers, loan against property, personal loans and business loans by comparing offers from leading banks and NBFCs.",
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

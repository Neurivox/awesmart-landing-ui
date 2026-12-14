import { asset } from "@/lib/assets";

export interface Person {
  name: string;
  role: string;
  photo: string;
  bio: string;
}

export const team: Person[] = [
  {
    name: "Nitesh Keshri",
    role: "CEO",
    photo: asset("/team/nitesh.webp"),
    bio: "Retail banking specialist with 20+ years at GE Money, ABN AMRO, Royal Bank of Scotland and HDFC Bank, leading teams across lending, client acquisition, branch banking and wealth management. His aim: take financial planning to the doorstep of the average household using digital.",
  },
  {
    name: "Rohit Dhar",
    role: "Co-Founder & Advisor",
    photo: asset("/team/rohit.webp"),
    bio: "A product leader who worked at eBay, PayPal and StubHub in the US, then at Flipkart, where he led eBooks & Books and shaped the digital products strategy later used to launch PhonePe.",
  },
  {
    name: "Sourav Keshari",
    role: "Head, Sales & Channel Distribution",
    photo: asset("/team/sourav.webp"),
    bio: "Over ten years in banking and hospitality at KFC, Mayfair Hotels and Kotak Mahindra Bank, with an MBA in Finance and Banking. He builds the sales channel and drives the company's marketing.",
  },
];

export const credentials = [
  { title: "AMFI registration (ARN-121789)", file: asset("/certificates/arn.webp") },
  { title: "Certificate of Incorporation", file: asset("/certificates/coi.webp") },
];

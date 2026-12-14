"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { site, waLink } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

const interests = ["Mutual fund investing", "Home loan", "Loan against property", "Personal / business loan", "Insurance", "Goal planning"];

const field =
  "w-full border-0 border-b border-paper/30 bg-transparent py-4 text-lg text-paper placeholder:text-paper/45 transition-colors focus:border-paper focus:outline-none focus:ring-0";

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.open(waLink(`Hi Awesmart, I'm ${d.get("name")} (${d.get("phone")}). I'd like to talk about: ${d.get("interest")}.`), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const rows: [string, string, string?][] = [
    ["Call", site.phones.map((p) => p.display).join("  ·  "), `tel:${site.phones[0].tel}`],
    ["Email", site.email, `mailto:${site.email}`],
    ["Visit", `${site.address.street}, ${site.address.city} ${site.address.postalCode}`, "https://maps.google.com/?q=Awesmart+Premium+Financial+Services+Bengaluru"],
    ["Hours", site.hours],
  ];

  return (
    <Section id="contact" index="07" label="Contact" tone="night" title={<>Let&apos;s talk <em className="text-[#aeaaff]">money</em>.</>} lead="Tell us where you are and where you want to be. An advisor will get back to you. No jargon, no pressure.">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <dl className="border-t border-white/15">
          {rows.map(([k, v, href]) => (
            <div key={k} className="grid grid-cols-[5rem_1fr] gap-4 border-b border-white/15 py-5">
              <dt className="eyebrow pt-1 text-paper/55">{k}</dt>
              <dd>{href ? <a href={href} className="hover:underline">{v}</a> : v}</dd>
            </div>
          ))}
        </dl>

        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label htmlFor="name" className="sr-only">Your name</label>
            <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
          </div>
          <div>
            <label htmlFor="phone" className="sr-only">Mobile number</label>
            <input id="phone" name="phone" required type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9+\s\-]{10,15}" placeholder="Mobile number" className={field} />
          </div>
          <div>
            <label htmlFor="interest" className="sr-only">I need help with</label>
            <select id="interest" name="interest" required defaultValue="" className={`${field} appearance-none`}>
              <option value="" disabled className="text-ink">I need help with…</option>
              {interests.map((i) => <option key={i} className="text-ink">{i}</option>)}
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-6 pt-6">
            <Button type="submit" variant="light" size="lg">
              <MessageCircle size={19} /> Continue on WhatsApp
            </Button>
            <p role="status" className="text-sm text-paper/70">{sent ? "Opening WhatsApp. We'll reply shortly." : "We don't store your details."}</p>
          </div>
        </form>
      </div>
    </Section>
  );
}

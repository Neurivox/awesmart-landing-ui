"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { testimonials } from "@/content/home";
import { site } from "@/content/site";
import { Section } from "@/components/ui/section";

const GOOGLE_URL = "https://share.google/i11whE5nY07bR18Lt";

export function Reviews() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) => setI((n) => (n + d + testimonials.length) % testimonials.length);

  return (
    <Section id="reviews" index="05" label="Client voices" title={<>Trust is earned <em className="text-accent">quietly</em>.</>}>
      <div className="grid gap-12 lg:grid-cols-[1fr_2.2fr]">
        <div>
          <p className="numeric font-display text-8xl leading-none">{site.ratings.google.score}</p>
          <p className="mt-4 text-ink-2">{site.ratings.google.count} reviews on Google</p>
          <p className="text-ink-2">{site.ratings.justdial.score} / 5 on Justdial, {site.ratings.justdial.count} votes</p>
          <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm underline decoration-ink/30 underline-offset-[6px] hover:decoration-ink">
            Read the reviews on Google
          </a>
        </div>

        <div>
          <div className="min-h-[19rem] sm:min-h-[16rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <blockquote className="font-display text-[1.75rem] leading-[1.25] text-balance sm:text-4xl">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.photo} alt="" width={52} height={52} className="h-[52px] w-[52px] rounded-full object-cover grayscale" />
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-ink-2">{t.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center gap-6 border-t border-rule pt-6">
            <span className="numeric text-sm text-ink-2">
              {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-paper">
                <ArrowLeft size={18} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next review" className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-paper">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

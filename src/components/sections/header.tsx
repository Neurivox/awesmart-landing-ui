"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site, waLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";

/** Sits on the dark hero at the top (light text), then turns into a frosted ivory bar once you scroll. */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const onDark = !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        onDark ? "border-b border-transparent" : "border-b border-rule bg-paper/90 backdrop-blur-md",
      )}
    >
      <Container className="flex h-[76px] items-center justify-between gap-8">
        <Link
          href="/"
          aria-label="Awesmart home"
          className="shrink-0"
          onClick={(e) => {
            // Already on the home page: Next treats this as a no-op, so scroll to the top ourselves.
            if (pathname === "/") {
              e.preventDefault();
              setOpen(false);
              window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
              if (window.location.hash) history.replaceState(null, "", window.location.pathname);
            }
          }}
        >
          <Logo tone={onDark ? "light" : "dark"} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn("text-[15px] transition-colors", onDark ? "text-paper/75 hover:text-paper" : "text-ink-2 hover:text-ink")}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a href={`tel:${site.phones[0].tel}`} className={cn("numeric text-[15px]", onDark ? "text-paper/75 hover:text-paper" : "text-ink-2 hover:text-ink")}>
            {site.phones[0].display}
          </a>
          <Button href={waLink()} variant={onDark ? "gold" : "solid"} className="h-11 px-6">
            Talk to an expert
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={cn("grid h-11 w-11 place-items-center lg:hidden", onDark ? "text-paper" : "text-ink")}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {open && (
        <nav aria-label="Mobile" className="border-t border-rule bg-paper lg:hidden">
          <Container className="flex flex-col py-4">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-rule py-4 font-display text-2xl">
                {n.label}
              </Link>
            ))}
            <Button href={waLink()} className="mt-6">Talk to an expert</Button>
          </Container>
        </nav>
      )}
    </header>
  );
}

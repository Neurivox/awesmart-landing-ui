import { cn } from "@/lib/cn";
import { asset } from "@/lib/assets";

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/brand/mark.svg")} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
      <span className="leading-none">
        <span className={cn("block text-[19px] font-semibold tracking-[0.16em]", tone === "light" ? "text-paper" : "text-accent")}>AWESMART</span>
        <span className={cn("mt-1 block text-[9px] font-semibold uppercase tracking-[0.3em]", tone === "light" ? "text-paper/55" : "text-ink-2")}>
          Let&apos;s talk money
        </span>
      </span>
    </span>
  );
}

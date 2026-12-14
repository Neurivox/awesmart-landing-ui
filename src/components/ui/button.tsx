import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-medium transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid: "rounded-full bg-ink text-paper hover:bg-accent",
        light: "rounded-full bg-paper text-ink hover:bg-white",
        gold: "rounded-full bg-gold text-night shadow-[0_10px_30px_-10px_rgb(230_184_92/0.7)] hover:bg-gold-soft",
        outlineLight: "rounded-full border border-white/30 text-paper hover:border-paper hover:bg-paper hover:text-night",
        outline: "rounded-full border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
        link: "underline decoration-current/30 underline-offset-[6px] hover:decoration-current",
      },
      size: { md: "h-12 px-7 text-[15px]", lg: "h-14 px-9 text-base", link: "" },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

type Props = VariantProps<typeof buttonVariants> & { href?: string } & React.ComponentProps<"button"> &
  Omit<React.ComponentProps<"a">, "href" | "ref" | "type">;

export function Button({ variant, size, className, href, children, ...rest }: Props) {
  const cls = cn(buttonVariants({ variant, size: variant === "link" ? "link" : size }), className);
  if (href) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(rest as React.ComponentProps<"a">)}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...(rest as React.ComponentProps<"button">)}>
      {children}
    </button>
  );
}

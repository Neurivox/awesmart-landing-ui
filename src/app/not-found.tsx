import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-night px-6 text-center text-paper">
      <div>
        <p className="font-display text-8xl text-gold-soft">404</p>
        <h1 className="mt-4 font-display text-3xl">This page took a different investment path.</h1>
        <p className="mt-3 text-paper/65">Let&apos;s get you back to something that compounds.</p>
        <Button href="/" variant="gold" className="mt-8">Back to home</Button>
        <p className="sr-only"><Link href="/">Home</Link></p>
      </div>
    </main>
  );
}

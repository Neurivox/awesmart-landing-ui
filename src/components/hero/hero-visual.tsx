import { asset } from "@/lib/assets";

/** Money-tree illustration (Awesmart's own artwork). It floats gently; reduced-motion users get it still. */
export function HeroVisual() {
  return (
    <div className="grid h-full w-full place-items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/illustrations/money-tree.svg")}
        alt="A money tree growing gold rupee coins from a red planter, watered from a blue can"
        width={489}
        height={489}
        fetchPriority="high"
        className="animate-float h-full w-full object-contain"
      />
    </div>
  );
}

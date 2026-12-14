import type { MetadataRoute } from "next";
import { calculators } from "@/content/calculators";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...calculators.map((c) => ({ url: `${site.url}/calculators/${c.slug}/`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}

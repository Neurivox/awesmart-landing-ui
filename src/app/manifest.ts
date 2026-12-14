import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { asset, BASE_PATH } from "@/lib/assets";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.description,
    start_url: `${BASE_PATH}/`,
    display: "standalone",
    background_color: "#070826",
    theme_color: "#070826",
    icons: [{ src: asset("/icon.png"), sizes: "512x512", type: "image/png" }],
  };
}

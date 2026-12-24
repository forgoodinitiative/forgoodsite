import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

// Add an entry here for every new page.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", SITE_URL).href }];
}

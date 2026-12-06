import type { MetadataRoute } from "next";
import { alternateUrls, languages, origin, pathFor, publishedSections } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return (["home", ...publishedSections] as const).flatMap((page) =>
    languages.map((language) => ({
      url: origin + pathFor(language, page),
      alternates: { languages: alternateUrls(page) },
    })),
  );
}

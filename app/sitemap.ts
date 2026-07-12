import { tours } from "@/data/tours";
import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tangorides.ph";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const tourPages: MetadataRoute.Sitemap = tours.map((tour) => ({
    url: `${baseUrl}/tours/${tour.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [`${baseUrl}${tour.image}`],
  }));

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/ride-collection`, changeFrequency: "monthly", priority: 0.7 },
    ...tourPages,
  ];
}

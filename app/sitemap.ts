import type { MetadataRoute } from "next";
import { REVIEW_VIDEOS } from "@/content/videos";
import { SITE_URL, cases, pages } from "@/lib/site";

/** lastmod беремо з `updated` у content/meta.json — змінюйте дату, коли міняєте текст сторінки. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; updated: string; images?: string[] }[] = [
    { path: "/", updated: pages.home.updated },
    { path: "/cases", updated: pages["cases-index"].updated },
    { path: "/academy", updated: pages.academy.updated },
    ...cases.map((c) => ({ path: `/cases/${c.slug}`, updated: c.updated, images: [`${SITE_URL}/assets/img/cases/${c.slug}/cover.jpg`] })),
  ];
  return routes.map(({ path, updated, images }) => ({
    url: SITE_URL + path,
    lastModified: updated,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/cases/") ? 0.7 : 0.8,
    ...(images ? { images } : {}),
    ...(path === "/cases"
      ? {
          videos: REVIEW_VIDEOS.map((v) => ({
            title: v.name,
            description: v.description,
            thumbnail_loc: SITE_URL + v.poster,
            content_loc: SITE_URL + v.src,
            duration: v.seconds,
          })),
        }
      : {}),
  }));
}

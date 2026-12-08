/**
 * ARCHIVED: /privatni-casovi-finki is no longer a page. The "_" folder keeps Next.js from routing it, and
 * next.config.ts redirects the old URL to /pripremi?fakultet=finki. The subject pages under
 * src/app/privatni-casovi-finki/[slug] are still live. To restore, move this file back to
 * src/app/privatni-casovi-finki/page.tsx, drop the redirect and re-add the page to the sitemap, llms.txt and
 * scripts/update-lastmod.mjs.
 */
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { FINKI_PAGE } from "@/data/facultyPages";
import { FacultyPageView } from "@/components/lessons/FacultyPageView";

export const metadata: Metadata = pageMeta({
  title: FINKI_PAGE.title,
  description: FINKI_PAGE.description,
  path: FINKI_PAGE.path,
});

// Same 60 s cache as /pripremi; the live list comes from Strapi.
export const revalidate = 60;

export default function PrivatniCasoviFinkiPage() {
  return <FacultyPageView page={FINKI_PAGE} />;
}

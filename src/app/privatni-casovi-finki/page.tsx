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

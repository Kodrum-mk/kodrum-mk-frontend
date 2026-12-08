import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { FEIT_PAGE } from "@/data/facultyPages";
import { FacultyPageView } from "@/components/lessons/FacultyPageView";

export const metadata: Metadata = pageMeta({
  title: FEIT_PAGE.title,
  description: FEIT_PAGE.description,
  path: FEIT_PAGE.path,
});

// Same 60 s cache as /pripremi; the live list comes from Strapi.
export const revalidate = 60;

export default function PrivatniFEITPage() {
  return <FacultyPageView page={FEIT_PAGE} />;
}

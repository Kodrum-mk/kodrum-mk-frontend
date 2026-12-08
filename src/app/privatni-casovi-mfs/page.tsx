import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { MFS_PAGE } from "@/data/facultyPages";
import { FacultyPageView } from "@/components/lessons/FacultyPageView";

export const metadata: Metadata = pageMeta({
  title: MFS_PAGE.title,
  description: MFS_PAGE.description,
  path: MFS_PAGE.path,
});

// Same 60 s cache as /pripremi; the live list comes from Strapi.
export const revalidate = 60;

export default function PrivatniMFSPage() {
  return <FacultyPageView page={MFS_PAGE} />;
}

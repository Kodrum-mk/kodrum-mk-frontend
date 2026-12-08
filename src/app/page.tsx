import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { CoursesPreview } from "@/components/home/CoursesPreview";
import { PrepSection } from "@/components/home/PrepSection";
import { InfoSection } from "@/components/home/InfoSection";

export const metadata: Metadata = pageMeta({
  title: "Кодрум – Приватни часови и испитна подготовка ФИНКИ",
  description:
    "Професионални приватни часови и испитна подготовка за студенти од ФИНКИ, ФЕИТ, МФС и Економски. Индивидуални и групни часови за СП, ООП, АПС, Калкулус 1 и бази во Скопје и онлајн.",
  path: "/",
});

// PrepSection reads Strapi through a 60 s cache, so the page is rebuilt at most once a minute and served from the CDN.
export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <Hero />
      <CoursesPreview />
      <PrepSection />
      <InfoSection />
    </>
  );
}

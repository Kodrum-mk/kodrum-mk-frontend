import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { HeroOffers } from "@/components/home/HeroOffers";
import { CoursesPreview } from "@/components/home/CoursesPreview";
import { PrepSection } from "@/components/home/PrepSection";
import { InfoSection } from "@/components/home/InfoSection";
import { SubjectsSection } from "@/components/lessons/SubjectsSection";
import { FINKI_PAGE } from "@/data/facultyPages";

export const metadata: Metadata = pageMeta({
  title: "Кодрум – Приватни часови и испитна подготовка ФИНКИ",
  description:
    "Приватни часови и испитна подготовка за студенти од ФИНКИ, ФЕИТ, МФС и Економски: СП, ООП, АПС, Калкулус и бази. Во Скопје и онлајн, во мали групи.",
  path: "/",
});

// PrepSection reads Strapi through a 60 s cache, so the page is rebuilt at most once a minute and served from the CDN.
export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <Hero />
      <HeroOffers />
      <SubjectsSection page={FINKI_PAGE} />
      <CoursesPreview />
      <PrepSection />
      <InfoSection />
    </>
  );
}

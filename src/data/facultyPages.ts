import { FACULTY_FAQ, FINKI_FAQ, type FaqEntry } from "@/data/faq";
import { FINKI_SUBJECTS } from "@/data/finkiSubjects";
import type { CardSubject } from "@/components/lessons/SubjectCard";

/**
 * One config per private-lessons landing page. ФИНКИ has per-subject pages (slug + topics, owner text in
 * llms-content.ts); ФЕИТ and МФС list only the five subject names already published on the home page cards.
 */
export type FacultyPage = {
  id: "finki" | "feit" | "mfs";
  /** As written on the site and in Strapi's `faculty`. */
  code: string;
  path: string;
  /** Page title and H1. */
  title: string;
  description: string;
  intro: string;
  subjectsIntro?: string;
  heroPoints: string[];
  subjects: (CardSubject & { short?: string })[];
  faq: FaqEntry[];
  /** Matches PrepSession.faculty. */
  match: RegExp;
  /** Grid columns on wide screens: subjects + the "other subject" card should fill whole rows. */
  columns: 3 | 4;
};

// The same three points as the home hero card; the faculty page repeats them for its faculty.
const heroPoints = [
  "Индивидуални 1-на-1 или мали групи",
  "Во живо во Скопје, онлајн или хибридно",
  "Решавање колоквиумски и испитни задачи од минати сесии",
];

const intro = (code: string) =>
  `Нудиме индивидуални (1-на-1) и групни приватни часови за студентите на ${code}. Часовите се одвиваат во живо во Скопје или онлајн со искусни ментори.`;

export const FINKI_PAGE: FacultyPage = {
  id: "finki",
  code: "ФИНКИ",
  path: "/privatni-casovi-finki",
  title: "Приватни часови за ФИНКИ",
  description:
    "Приватни часови за ФИНКИ: СП, ООП, АПС, Калкулус, Дискретна, Веб и Бази. Во живо во Скопје или онлајн, индивидуално или во мали групи.",
  intro:
    "Нудиме индивидуални (1-на-1) и групни приватни часови за студентите на ФИНКИ за најтешките предмети. Часовите се одвиваат во живо во Скопје или онлајн со искусни ментори.",
  subjectsIntro:
    "Кликни на предмет за да видиш како работиме и на што се фокусираме.",
  heroPoints,
  subjects: FINKI_SUBJECTS,
  faq: FINKI_FAQ,
  match: /финки|finki/i,
  columns: 4,
};

export const FEIT_PAGE: FacultyPage = {
  id: "feit",
  code: "ФЕИТ",
  path: "/privatni-casovi-feit",
  title: "Приватни часови за ФЕИТ",
  description:
    "Приватни часови за ФЕИТ: Математика 1, Основи на електротехника, Физика, Електронски системи, Сигнали и Системи. Во Скопје или онлајн.",
  intro: intro("ФЕИТ"),
  heroPoints,
  subjects: [
    { name: "Математика 1" },
    { name: "Основи на електротехника" },
    { name: "Физика" },
    { name: "Електронски системи" },
    { name: "Сигнали и Системи" },
  ],
  faq: FACULTY_FAQ,
  match: /феит|feit/i,
  columns: 3,
};

export const MFS_PAGE: FacultyPage = {
  id: "mfs",
  code: "МФС",
  path: "/privatni-casovi-mfs",
  title: "Приватни часови за МФС",
  description:
    "Приватни часови за МФС: Математика 1, Механика, Инженерска графика, Техничка подготовка, Материјали. Во живо во Скопје или онлајн.",
  intro: intro("МФС"),
  heroPoints,
  subjects: [
    { name: "Математика 1" },
    { name: "Механика" },
    { name: "Инженерска графика" },
    { name: "Техничка подготовка" },
    { name: "Материјали" },
  ],
  faq: FACULTY_FAQ,
  match: /мфс|mfs/i,
  columns: 3,
};

/** The live faculty landing pages. ФИНКИ's is archived (src/app/_archive); FINKI_PAGE stays for its subject list. */
export const FACULTY_PAGES = [FEIT_PAGE, MFS_PAGE];

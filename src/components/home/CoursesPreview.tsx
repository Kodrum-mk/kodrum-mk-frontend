"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { COURSES_URL } from "@/lib/site";

interface FacultyCard {
  id: string;
  name: string;
  courses: string[];
}

const facultyData: FacultyCard[] = [
  {
    id: "finki",
    name: "ФИНКИ",
    courses: [
      "Математика 1",
      "Структурно програмирање",
      "Објектно програмирање",
      "Алгоритми и податоци",
      "Веб Програмирање",
    ],
  },
  {
    id: "feit",
    name: "ФЕИТ",
    courses: [
      "Математика 1",
      "Основи на електротехника",
      "Физика",
      "Електронски системи",
      "Сигнали и Системи",
    ],
  },
  {
    id: "mfs",
    name: "МФС",
    courses: [
      "Математика 1",
      "Механика",
      "Инженерска графика",
      "Техничка подготовка",
      "Материјали",
    ],
  },
  {
    id: "ekonomski",
    name: "Економски",
    courses: [
      "Математика",
      "Статистика",
      "Микроекономија",
      "Сметководство",
      "Менаџмент",
    ],
  },
];

const ACCENTS = ["bg-teal", "bg-yellow", "bg-ink", "bg-teal-dk"];

function FacultyCardView({
  faculty,
  accent,
}: {
  faculty: FacultyCard;
  accent: string;
}) {
  return (
    <div className="relative h-full overflow-hidden rounded-3xl border-2 border-line bg-white p-7 shadow-[0_24px_50px_-40px_rgba(30,66,74,.6)]">
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-1.5 ${accent}`}
      />
      <h3 className="text-[28px] font-extrabold tracking-[-.02em] text-ink">
        {faculty.name}
      </h3>
      <ul className="mt-5 space-y-3">
        {faculty.courses.map((course) => (
          <li
            key={course}
            className="flex items-start gap-3 text-[17px] leading-snug text-body"
          >
            <span
              aria-hidden
              className="mt-[.55em] h-2 w-2 shrink-0 rounded-full bg-teal"
            />
            {course}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CoursesPreview() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="relative overflow-hidden pb-16 pt-4 sm:pb-20">
      <div className="u-wrap">
        <SectionHeading
          title="Курсеви"
          intro="Онлајн курсеви по факултет, за предметите подолу."
        />
        <div className="-mt-2 mb-10 flex flex-wrap justify-center gap-3">
          <Button
            href={COURSES_URL}
            variant="teal"
            size="lg"
            data-analytics-subject="Курсеви: Види ги сите"
          >
            Види ги сите
          </Button>
          <Button
            variant="outline"
            size="lg"
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
            className="motion-reduce:hidden"
          >
            {paused ? "Продолжи го движењето" : "Запри го движењето"}
          </Button>
        </div>
      </div>

      {/* CSS marquee (globals.css): pauses on hover, keyboard focus, the button above, and stops for reduced motion,
          where the row becomes swipeable instead. Only the first copy is read by screen readers. */}
      <div className="marquee-wrap relative w-full overflow-hidden motion-reduce:overflow-x-auto">
        <div className={`marquee flex w-max${paused ? " is-paused" : ""}`}>
          {[0, 1, 2].map((copy) => (
            <ul key={copy} className="flex" aria-hidden={copy > 0 || undefined}>
              {facultyData.map((faculty, i) => (
                <li key={faculty.id} className="w-[320px] shrink-0 pr-5 md:w-[380px]">
                  <FacultyCardView faculty={faculty} accent={ACCENTS[i % ACCENTS.length]} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

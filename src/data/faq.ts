/**
 * Questions and answers shown in the FAQ accordions (and published as FAQPage structured data).
 * Moved here, unchanged, from /cpp and the home page so every page reuses the same wording.
 * Answers are plain text, so they can also go into JSON-LD.
 */
export type FaqEntry = { q: string; a: string; bullets?: string[] };

const CPP: Record<string, FaqEntry> = {
  conditions: {
    q: "Кои се условите за запишување?",
    a: "Не постојат специјални услови. Нашите курсеви и припреми се отворени за сите студенти независно од факултетот и успехот.",
  },
  location: {
    q: "Каде се одржуваат физичките припреми?",
    a: "Физичките припреми се одржуваат на локација во Скопје. Точните адреси се наведени при запишување на одредена припрема.",
  },
  online: {
    q: "Дали можам да посетувам припрема онлајн?",
    a: "Да, голем дел на нашите припреми се достапни онлајн преку видео повик, а некои се хибридно или целосно онлајн. Ова е наведено при секоја припрема.",
  },
  payment: {
    q: "Кога е плаќањето?",
    a: "Плаќањето се врши однапред пред почетокот на припремата или курсот преку банкарски трансфер или картичка.",
  },
  discount: {
    q: "Дали постои попуст за студенти?",
    a: "Да, нудиме специјални промо пакети и попусти. Провери ги нашите промо понуди за да ги видиш тековните акции.",
  },
  schedule: {
    q: "Каков е распоредот на припремата?",
    a: "Припремите обично траат 2-4 дена по 2-3 часа дневно. Точниот распоред е наведен на страницата за одредена припрема.",
  },
  certificate: {
    q: "Дали добивам сертификат?",
    a: "Издаваме потврди за успешно завршување на курсевите. За припремите, исходот зависи од успехот на испитот.",
  },
  cancel: {
    q: "Дали можам да се откажам по запишување?",
    a: "Откажувањето е можно до 48 часа пред почетокот на припремата или курсот. По тој период, одлуката е финална и плаќањето не се враќа.",
  },
};

/** All eight, in the order of the /cpp page. */
export const CPP_FAQ: FaqEntry[] = Object.values(CPP);

/** The "Часови за ФИНКИ" question, shared by the home page and /privatni-casovi-finki. */
const FINKI: FaqEntry = {
  q: "Дали нудите приватни часови за студенти на ФИНКИ?",
  a: "Да! Нудиме специјализирани индивидуални (1-на-1) и групни приватни часови за студентите на ФИНКИ за сите најтешки предмети. Часовите се одвиваат во живо во Скопје или онлајн со искусни ментори.",
  bullets: [
    "Структурно и Објектно-ориентирано програмирање (СП / ООП)",
    "Алгоритми и структури на податоци (АПС)",
    "Калкулус 1 и 2 / Дискретна математика",
    "Веб програмирање и Бази на податоци",
  ],
};

export const HOME_FAQ: FaqEntry[] = [
  FINKI,
  {
    q: "Зошто Припрема во Кодрум?",
    a: "Во Кодрум се спремаме преку решавање испитни задачи, учење на корисни теми од материјалот, и разни техники и финти за положување на испитот на НАЈЛЕСЕН и НАЈБРЗ начин.",
  },
  {
    q: "Што е различно за Кодрум?",
    a: "Кодрум нуди различни можности за спремање на испит:",
    bullets: [
      "Во живо Припреми во Скопје",
      "Онлајн приватни часови и менторство",
      "Курсеви со испитни задачи",
    ],
  },
  {
    q: "Како да се пријавам?",
    a: "Пријавувањето е едноставно – пополни ја формата на страницата Контакт, пиши ни на Viber/WhatsApp на +389 75 295 582, или контактирај нè преку социјалните мрежи. Наш тим ќе те исконтактира веднаш.",
  },
];

/** Subsets for pages where a few questions help the visitor decide. Same answers as /cpp. */
export const PRIPREMI_FAQ: FaqEntry[] = [
  CPP.conditions,
  CPP.location,
  CPP.online,
  CPP.schedule,
  CPP.payment,
  CPP.cancel,
];
export const PROMO_FAQ: FaqEntry[] = [
  CPP.discount,
  CPP.conditions,
  CPP.payment,
  CPP.cancel,
];
export const KONTAKT_FAQ: FaqEntry[] = [
  CPP.conditions,
  CPP.online,
  CPP.payment,
];
export const FINKI_FAQ: FaqEntry[] = [
  FINKI,
  CPP.online,
  CPP.location,
  CPP.payment,
  CPP.conditions,
];

/** FAQ for the faculty landing pages that have no faculty-specific question. */
export const FACULTY_FAQ: FaqEntry[] = [
  CPP.online,
  CPP.location,
  CPP.payment,
  CPP.conditions,
];

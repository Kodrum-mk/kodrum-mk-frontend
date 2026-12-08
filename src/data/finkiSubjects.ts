/**
 * The FINKI subjects Kodrum teaches, for /privatni-casovi-finki and the subject pages under it.
 * The text is the owner's own, taken from src/lib/llms-content.ts (the "Приватни часови за ФИНКИ" section),
 * so the site, llms.txt and llms-full.txt describe the subjects the same way. Nothing here is a price,
 * a rating or a claim that is not already published.
 */
export type FinkiSubject = {
  slug: string;
  name: string;
  /** Short name used in lists and titles, e.g. "СП". */
  short: string;
  /** Programming language(s), where the subject has them. */
  language?: string;
  topics: string[];
  examFocus?: string;
  /** Matched against a live session's title to show that subject's upcoming preparations. */
  match: RegExp;
};

export const FINKI_SUBJECTS: FinkiSubject[] = [
  {
    slug: "strukturno-programiranje",
    name: "Структурно програмирање",
    short: "СП",
    language: "C / C++",
    topics: [
      "основни типови податоци и оператори",
      "структури за контрола на тек (if-else, switch, for, while, do-while)",
      "функции и опсег на променливи",
      "еднодимензионални и дводимензионални низи (матрици)",
      "текстуални низи (стрингови)",
      "покажувачи (pointers) и аритметика на покажувачи",
      "структури (struct)",
      "динамичка алокација на меморија (malloc, free, new, delete)",
      "работа со датотеки (files)",
      "рекурзија",
    ],
    examFocus:
      "Задачи од лабораториски вежби, задачи од прв и втор колоквиум, испитни рокови.",
    match: /структурно/i,
  },
  {
    slug: "objektno-orientirano-programiranje",
    name: "Објектно-ориентирано програмирање",
    short: "ООП",
    language: "C++ и Java",
    topics: [
      "концепти на објектно-ориентирано програмирање, класи и објекти",
      "енкапсулација",
      "конструктори (default, параметарски, copy constructor) и деструктори",
      "преоптоварување на оператори (operator overloading)",
      "пријателски функции и класи (friend)",
      "наследување (единечно, повеќекратно, хиерархиско)",
      "полиморфизам, виртуелни методи и чисти виртуелни функции, апстрактни класи",
      "ракување со исклучоци (exception handling)",
      "генеричко програмирање и шаблони (templates)",
    ],
    examFocus:
      "Справување со комплексни колоквиумски задачи со наследување и динамички структури.",
    match: /објектно/i,
  },
  {
    slug: "algoritmi-i-strukturi-na-podatoci",
    name: "Алгоритми и структури на податоци",
    short: "АПС",
    topics: [
      "анализа на комплексност на алгоритми (Big-O нотација)",
      "линеарни податочни структури (поврзани листи, стекови, редици)",
      "хиерархиски структури (бинарни дрва, дрва за пребарување - BST, AVL дрва, B-дрва)",
      "хеширање и табели на дисперзија",
      "графови и графовски алгоритми (BFS, DFS, Dijkstra, Kruskal, Prim)",
      "техники за проектирање алгоритми (раздели па владеј, алчни алгоритми, динамичко програмирање)",
    ],
    examFocus:
      "Испитни задачи со оптимизација на временска и просторна комплексност.",
    match: /алгоритми/i,
  },
  {
    slug: "kalkulus",
    name: "Калкулус 1 и 2",
    short: "Калкулус",
    topics: [
      "низи",
      "лимити",
      "изводи",
      "испитување на функции и графици",
      "интеграли (неопределени и определени)",
      "диференцијални равенки",
    ],
    examFocus: "Комплетни решенија на испитни листови од претходни сесии.",
    match: /калкулус/i,
  },
  {
    slug: "diskretna-matematika",
    name: "Дискретна математика",
    short: "Дискретна математика",
    topics: [
      "исказна и предикатна логика",
      "множества",
      "релации",
      "графови",
      "комбинаторика",
      "математичка индукција",
    ],
    match: /дискретна/i,
  },
  {
    slug: "veb-programiranje",
    name: "Веб програмирање",
    short: "Веб",
    topics: [
      "HTML5, CSS3 и JavaScript (ES6+)",
      "React.js (компоненти, state, hooks, рутирање)",
      "Node.js и Express",
      "REST API",
      "поврзување со бази на податоци",
      "автентикација и авторизација (JWT)",
    ],
    match: /веб/i,
  },
  {
    slug: "bazi-na-podatoci",
    name: "Бази на податоци",
    short: "Бази",
    topics: [
      "Entity-Relationship (ER) дијаграми",
      "релационен модел на податоци и релациона алгебра",
      "SQL (податочни дефиниции, сложени пребарувања, спојувања, агрегатни функции, подпрашања)",
      "нормализација (1NF, 2NF, 3NF, BCNF)",
      "трансакции, ACID својства и индексирање",
    ],
    match: /бази/i,
  },
];

/** The three class formats, as already published in llms.txt. */
export const FINKI_FORMATS = [
  {
    name: "Во живо во Скопје",
    text: "Индивидуални или мали групи во училница со директна интеракција.",
  },
  {
    name: "Онлајн",
    text: "Интерактивни сесии преку видео повик, дигитална табла, споделување екран и снимки од часовите.",
  },
  {
    name: "Хибридно",
    text: "Комбинација од часови во живо и дигитални материјали.",
  },
];

/**
 * The three steps shown on the FINKI pages. Drafted from the FAQ "Како да се пријавам?" and the formats above,
 * not from new claims: the owner should confirm the wording.
 */
export const FINKI_STEPS = [
  {
    title: "Избери предмет",
    text: "Кажи ни за кој предмет од ФИНКИ ти треба помош и кога е испитот или колоквиумот.",
  },
  {
    title: "Договори термин",
    text: "Пополни ја формата или пиши ни на Viber/WhatsApp. Заедно го договараме времето и дали сакаш индивидуален час или мала група.",
  },
  {
    title: "Учи во живо или онлајн",
    text: "Часот се одржува во живо во Скопје или онлајн преку видео повик, со решавање задачи од минати колоквиуми и испити.",
  },
];

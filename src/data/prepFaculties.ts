/**
 * The faculties a student can pick in the navbar ("Приватни часови"), the footer and the home hero. Each one
 * opens /pripremi with that faculty's filter selected: /pripremi?fakultet=<id>. `match` is tested against
 * PrepSession.faculty, which comes from Strapi (today "ФИНКИ", "ФЕИТ" and "Машински").
 */
export type PrepFaculty = { id: string; label: string; match: RegExp };

export const PREP_FACULTIES: PrepFaculty[] = [
  { id: "finki", label: "ФИНКИ", match: /финки|finki/i },
  { id: "feit", label: "ФЕИТ", match: /феит|feit/i },
  { id: "masinski", label: "Машински", match: /машин|мфс|mfs/i },
];

export const FACULTY_PARAM = "fakultet";

export const prepFacultyHref = (id: string) =>
  `/pripremi?${FACULTY_PARAM}=${id}`;

export const findPrepFaculty = (id: string | null | undefined) =>
  PREP_FACULTIES.find((f) => f.id === id);

/** The faculty whose `match` fits a Strapi faculty label, e.g. "Машински" -> masinski. */
export const prepFacultyFor = (label: string) =>
  PREP_FACULTIES.find((f) => f.match.test(label));

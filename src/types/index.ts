export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  price: string;
  instructor: {
    name: string;
    avatar: string;
  };
  level: string;
  duration: string;
  thumbnail: string;
}

export interface PrepDateBlock {
  startIso: string;
  endIso: string;
  days: number;
  /** Human label for the block, e.g. "11ти – 12ти Септември". */
  label: string;
  note?: string;
}

export interface PrepSession {
  id: string;
  subjectId?: string;
  prepSessionId?: string;
  title: string;
  description: string;
  faculty: string;
  instructor: string;
  startDateIso?: string;
  endDateIso?: string;
  startDate: string;
  /** Every run of class days, in chronological order. Empty for single-date subjects. */
  dateBlocks?: PrepDateBlock[];
  /** All block labels joined, e.g. "11ти – 12ти Септември, 18ти – 19ти Септември". */
  datesLabel?: string;
  examDate?: string;
  duration?: string | null;
  /** Number of class days, when Strapi gives one (schedule blocks or a numeric duration). */
  days?: number;
  price?: number;
  spotsLeft: number;
  totalSpots?: number;
  hasOnlineCourse?: boolean;
  level: string;
  status: string;
  format: string;
}

export type ReferralSource =
  | "social"
  | "friend"
  | "group"
  | "returning"
  | "other";

/** The "Начин на учење" choice on the last step of the signup form. */
export type LearningMode = "prep" | "course" | "private";

export interface SignupFormState {
  ime: string;
  prezime: string;
  email: string;
  telefon: string;
  /** Asked only when attendancePreference is "online". */
  discordUsername: string;
  attendancePreference: "online" | "physical";
  referralSource: ReferralSource | "";
  referralSourceOther: string;
  /** Optional friend's name, asked only when referralSource is "friend" (10% off for both if the friend attends). */
  referredBy: string;
  learningMode: LearningMode | "";
}

export interface PromoPackage {
  id: string;
  badge?: string;
  featured?: boolean;
  title: string;
  description: string;
  originalPrice: string;
  discount: string;
  savings: string;
  courses: string[];
  includes: string[];
  noteText?: string;
  registrationUrl: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  subtitle: string;
}

export interface NavLink {
  label: string;
  href: string;
}

import { redirect } from "next/navigation";

// Applications are managed in KSIS now.
export default function ApplicationsAdminPage() {
  redirect("https://ksis.kodrum.dev/exam-preparations/applications");
}

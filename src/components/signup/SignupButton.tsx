"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import type { PrepSession } from "@/types";
import { hasSessionStarted } from "@/utils/prepDates";
import { SignupDialog } from "./SignupDialog";

/** A button that opens the signup form with a subject picker as its first step. */
export function SignupButton({
  sessions,
  children,
  variant = "yellow",
  className,
  analyticsSubject,
}: {
  sessions: PrepSession[];
  children: ReactNode;
  variant?: "yellow" | "teal" | "outline";
  className?: string;
  analyticsSubject?: string;
}) {
  const [open, setOpen] = useState(false);
  // same rule as /pripremi: a subject that has already started takes no new signups
  const upcoming = useMemo(
    () => sessions.filter((s) => !hasSessionStarted(s)),
    [sessions],
  );

  return (
    <>
      <Button
        variant={variant}
        size="lg"
        className={className}
        aria-haspopup="dialog"
        data-analytics-subject={analyticsSubject}
        onClick={() => setOpen(true)}
      >
        {children}
      </Button>
      {open && (
        <SignupDialog sessions={upcoming} onClose={() => setOpen(false)} />
      )}
    </>
  );
}

"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/utils/cn";

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

export interface SelectOptionGroup {
  label: string;
  options: SelectOption[];
}

interface SelectDropdownProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  groups: SelectOptionGroup[];
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  className?: string;
}

export function SelectDropdown({
  id,
  value,
  onChange,
  groups,
  placeholder = "Избери…",
  searchable = true,
  searchPlaceholder = "Пребарај предмет…",
  emptyText = "Нема резултати.",
  disabled = false,
  className,
}: SelectDropdownProps) {
  const autoId = useId();
  const triggerId = id ?? `${autoId}-trigger`;
  const listboxId = `${autoId}-listbox`;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const allOptions = useMemo(
    () => groups.flatMap((g) => g.options),
    [groups],
  );

  const selected = useMemo(
    () => allOptions.find((o) => o.value === value) ?? null,
    [allOptions, value],
  );

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => {
        const groupMatches = g.label.toLowerCase().includes(q);
        const options = groupMatches
          ? g.options
          : g.options.filter(
              (o) =>
                o.label.toLowerCase().includes(q) ||
                (o.sublabel?.toLowerCase().includes(q) ?? false),
            );
        return { ...g, options };
      })
      .filter((g) => g.options.length > 0);
  }, [groups, query]);

  const flatVisible = useMemo(
    () => filteredGroups.flatMap((g) => g.options),
    [filteredGroups],
  );

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  // Focus search input when opening (when there are enough options to benefit from search)
  const showSearch = searchable && allOptions.length > 5;
  useEffect(() => {
    if (!open) {
      setQuery("");
      setHighlighted(-1);
      return;
    }
    const idx = flatVisible.findIndex((o) => o.value === value);
    setHighlighted(idx >= 0 ? idx : 0);
    if (showSearch) {
      requestAnimationFrame(() => searchRef.current?.focus());
    }
  }, [open, showSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  function pick(option: SelectOption) {
    onChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (disabled) return;
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (flatVisible.length > 0) {
        setHighlighted((prev) => (prev + 1) % flatVisible.length);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (flatVisible.length > 0) {
        setHighlighted((prev) => (prev <= 0 ? flatVisible.length - 1 : prev - 1));
      }
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const target = flatVisible[highlighted];
      if (target) pick(target);
    }
  }

  let runningIndex = -1;

  return (
    <div ref={rootRef} onKeyDown={handleKeyDown} className={cn("relative", className)}>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={cn(
          "flex w-full items-center justify-between gap-3 rounded-2xl border-2 bg-white px-4 py-3 text-left text-[16px] outline-none transition",
          open
            ? "border-teal ring-4 ring-teal/20"
            : "border-line hover:border-teal/60 focus:border-teal focus:ring-4 focus:ring-teal/20",
          disabled && "cursor-not-allowed opacity-60",
        )}
      >
        <span className={cn("truncate", selected ? "font-bold text-ink" : "font-medium text-muted")}>
          {selected ? selected.label : placeholder}
        </span>
        <svg
          viewBox="0 0 24 24"
          className={cn(
            "h-5 w-5 shrink-0 text-muted transition-transform duration-200",
            open && "rotate-180 text-teal",
          )}
          fill="none"
          aria-hidden
        >
          <path
            d="m6 9 6 6 6-6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-labelledby={triggerId}
          className="mt-2 overflow-hidden rounded-2xl border-2 border-line bg-white shadow-[0_24px_50px_-24px_rgba(30,66,74,.45)]"
        >
          {showSearch && (
            <div className="border-b border-line bg-paper-2/60 p-2.5">
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlighted(0);
                }}
                placeholder={searchPlaceholder}
                className="w-full rounded-xl border border-line bg-white px-3 py-2 text-[14px] text-ink outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/20"
              />
            </div>
          )}

          <div className="max-h-64 overflow-y-auto p-1.5">
            {filteredGroups.length === 0 ? (
              <p className="px-3 py-4 text-center text-[14px] font-medium text-muted">
                {emptyText}
              </p>
            ) : (
              filteredGroups.map((group) => (
                <div key={group.label} className="mb-1 last:mb-0">
                  <div className="px-3 pb-1 pt-2 text-[11px] font-black uppercase tracking-[.12em] text-teal">
                    {group.label}
                  </div>
                  <div className="space-y-0.5">
                    {group.options.map((opt) => {
                      runningIndex += 1;
                      const idx = runningIndex;
                      const isSelected = opt.value === value;
                      const isHighlighted = idx === highlighted;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setHighlighted(idx)}
                          onClick={() => pick(opt)}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition",
                            isSelected
                              ? "bg-teal-lt/80 text-ink font-extrabold"
                              : isHighlighted
                                ? "bg-paper-2 text-ink font-bold"
                                : "text-ink font-semibold hover:bg-paper-2",
                          )}
                        >
                          <span className="min-w-0">
                            <span className="block truncate text-[15px] leading-snug">
                              {opt.label}
                            </span>
                            {opt.sublabel && (
                              <span className="block truncate text-[12px] font-medium text-muted">
                                {opt.sublabel}
                              </span>
                            )}
                          </span>
                          {isSelected && (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-4 w-4 shrink-0 text-teal-dk"
                              fill="none"
                              aria-hidden
                            >
                              <path
                                d="m5 12.5 4.5 4.5L19 7.5"
                                stroke="currentColor"
                                strokeWidth="2.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

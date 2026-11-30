"use client";

import { useState, useRef, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import { format, parseISO, startOfDay, addDays, isValid } from "date-fns";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Returns today's date in local YYYY-MM-DD format.
 */
export function getTodayDateString(): string {
  return format(new Date(), "yyyy-MM-dd");
}

/**
 * Returns a YYYY-MM-DD string offset by `days` from `baseDateStr` (defaults to today).
 */
export function getOffsetDateString(days: number, baseDateStr?: string): string {
  const base = baseDateStr ? parseISO(baseDateStr) : new Date();
  const safeBase = isValid(base) ? base : new Date();
  return format(addDays(safeBase, days), "yyyy-MM-dd");
}

/**
 * Clamps a YYYY-MM-DD string so it is never earlier than `minStr` (defaults to today).
 */
export function clampFutureDate(dateStr: string, minStr?: string): string {
  const todayStr = getTodayDateString();
  const minEffective = minStr && minStr > todayStr ? minStr : todayStr;
  if (!dateStr || dateStr < minEffective) return minEffective;
  return dateStr;
}

interface ThemedDatePickerProps {
  value: string;
  onChange: (dateStr: string) => void;
  minDate?: string; // YYYY-MM-DD, defaults to today
  placeholder?: string;
  className?: string;
  variant?: "light" | "minimal" | "dark" | "pill";
  align?: "left" | "right";
  openDirection?: "down" | "up";
  "aria-label"?: string;
}

export function ThemedDatePicker({
  value,
  onChange,
  minDate,
  placeholder = "Select date",
  className = "",
  variant = "light",
  align = "left",
  openDirection = "down",
  "aria-label": ariaLabel,
}: ThemedDatePickerProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const today = startOfDay(new Date());
  const parsedMin = minDate ? startOfDay(parseISO(minDate)) : today;
  const effectiveMin = isValid(parsedMin) && parsedMin >= today ? parsedMin : today;

  const parsedSelected = value ? parseISO(value) : undefined;
  const selectedDate =
    parsedSelected && isValid(parsedSelected) ? startOfDay(parsedSelected) : undefined;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const formattedDisplay = selectedDate
    ? format(selectedDate, "dd MMM yyyy")
    : placeholder;

  const triggerBase =
    variant === "minimal"
      ? "w-full flex items-center justify-between gap-2 text-left cursor-pointer outline-none text-xs sm:text-sm font-semibold text-[#1A0F0A]"
      : variant === "pill"
      ? "flex items-center justify-between gap-2 font-bold text-xs text-[#1A0F0A] bg-[#F5EFEB] px-2.5 py-1.5 rounded-md border border-[#2C1A10]/10 hover:border-[#8C6747]/50 cursor-pointer outline-none"
      : variant === "dark"
      ? "w-full flex items-center justify-between gap-2 px-4 py-3 bg-[#2C1A10] border border-white/30 rounded-xl text-xs font-medium text-white hover:border-white/60 focus:border-white transition cursor-pointer outline-none"
      : "w-full flex items-center justify-between gap-2 px-3 py-2.5 bg-[#FBF9F5] border border-[#2C1A10]/15 rounded-xl text-xs font-semibold text-[#1A0F0A] hover:border-[#8C6747]/50 focus:border-[#1A0F0A] transition cursor-pointer outline-none";

  const iconColor = variant === "dark" ? "text-[#E6DCCE]" : "text-[#8C6747]";
  const posVertical = openDirection === "up" ? "bottom-full mb-2" : "top-full mt-2";

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={open}
        className={triggerBase}
      >
        <span className="truncate">{formattedDisplay}</span>
        <CalendarIcon size={13} className={`${iconColor} shrink-0`} />
      </button>

      {open && (
        <div
          className={`absolute z-[70] ${posVertical} ${
            align === "right" ? "right-0" : "left-0"
          } bg-[#FBF9F5] border border-[#2C1A10]/15 rounded-2xl shadow-2xl p-4 w-[290px] sm:w-[306px] text-[#1A0F0A]`}
        >
          <DayPicker
            mode="single"
            selected={selectedDate}
            defaultMonth={selectedDate && selectedDate >= effectiveMin ? selectedDate : effectiveMin}
            onSelect={(day) => {
              if (day) {
                onChange(format(day, "yyyy-MM-dd"));
                setOpen(false);
              }
            }}
            disabled={{ before: effectiveMin }}
            startMonth={effectiveMin}
            showOutsideDays={false}
            components={{
              Chevron: ({ orientation }) =>
                orientation === "left" ? (
                  <ChevronLeft size={15} className="text-[#1A0F0A]" />
                ) : (
                  <ChevronRight size={15} className="text-[#1A0F0A]" />
                ),
            }}
            classNames={{
              root: "w-full select-none",
              months: "relative flex flex-col",
              month: "space-y-3",
              month_caption: "flex items-center justify-center h-8",
              caption_label: "text-xs font-bold uppercase tracking-wider text-[#1A0F0A]",
              nav: "flex items-center justify-between absolute inset-x-0 top-0 h-8",
              button_previous:
                "w-7 h-7 rounded-full flex items-center justify-center bg-[#F5EFEB] hover:bg-[#E6DCCE] transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed",
              button_next:
                "w-7 h-7 rounded-full flex items-center justify-center bg-[#F5EFEB] hover:bg-[#E6DCCE] transition cursor-pointer",
              month_grid: "w-full border-collapse",
              weekdays: "grid grid-cols-7 mb-1",
              weekday:
                "text-[10px] font-bold uppercase tracking-wider text-[#8C6747] text-center py-1",
              week: "grid grid-cols-7 gap-0.5",
              day: "flex items-center justify-center h-9 w-9 mx-auto text-xs font-medium rounded-full transition-colors text-[#1A0F0A]",
              day_button:
                "w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#E6DCCE] transition-colors",
              selected:
                "[&>button]:!bg-[#1A0F0A] [&>button]:!text-white [&>button]:font-bold [&>button]:shadow-sm [&>button:hover]:!bg-[#2C1A10]",
              today: "[&>button]:ring-1 [&>button]:ring-[#8C6747] [&>button]:font-bold [&>button]:text-[#8C6747]",
              outside: "!invisible !pointer-events-none",
              disabled:
                "[&>button]:!text-[#1A0F0A]/25 [&>button]:!cursor-not-allowed [&>button:hover]:!bg-transparent [&>button]:line-through [&>button]:decoration-[#1A0F0A]/15",
            }}
          />

          <div className="mt-2 pt-2 border-t border-[#2C1A10]/10 flex items-center justify-between text-[10px] text-[#5A3D2C]/70">
            <span>Tehri Lake · IST</span>
            <button
              type="button"
              onClick={() => {
                const target = format(effectiveMin, "yyyy-MM-dd");
                onChange(target);
                setOpen(false);
              }}
              className="font-bold text-[#8C6747] hover:text-[#1A0F0A] uppercase tracking-wider cursor-pointer"
            >
              Earliest Available
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Calendar, Users, Home, ArrowRight, ChevronUp, ChevronDown } from "lucide-react";
import { rooms } from "@/lib/data";
import { ThemedDatePicker, getTodayDateString, getOffsetDateString } from "@/components/ThemedDatePicker";

export function BookingBar() {
  const router = useRouter();
  const pathname = usePathname();

  const todayStr = getTodayDateString();
  const [checkIn, setCheckIn] = useState(() => todayStr);
  const [checkOut, setCheckOut] = useState(() => getOffsetDateString(2));

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    if (val >= checkOut) {
      setCheckOut(getOffsetDateString(1, val));
    }
  };
  const [guests, setGuests] = useState(2);
  const [selectedRoom, setSelectedRoom] = useState("lake-view-suite");
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar when scrolled past 250px
      setIsVisible(window.scrollY > 250);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests: String(guests),
      room: selectedRoom
    });
    router.push(`/booking?${params.toString()}`);
  };

  // Do not show sticky bar on login/auth, guest portal (/profile), or admin screens
  const isHiddenPage =
    !pathname ||
    pathname.startsWith("/auth") ||
    pathname === "/profile" ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/register");

  if (!isVisible || isHiddenPage) return null;

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-4xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-6">
      
      {/* Minimize/Maximize Toggle Button */}
      <div className="flex justify-end mb-1.5 sm:hidden">
        <button
          type="button"
          onClick={() => setIsMinimized(!isMinimized)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A0F0A] text-white text-[10px] font-semibold shadow-lg border border-white/10 transition-all hover:bg-[#2C1A10] cursor-pointer"
          aria-label={isMinimized ? "Expand booking bar" : "Minimize booking bar"}
        >
          {isMinimized ? (
            <>
              <ChevronUp size={12} />
              <span>Open Booking</span>
            </>
          ) : (
            <>
              <ChevronDown size={12} />
              <span>Minimize</span>
            </>
          )}
        </button>
      </div>

      {/* Minimized Mobile State: Just a compact pill */}
      {isMinimized && (
        <div className="sm:hidden flex items-center justify-between gap-3 bg-white/95 backdrop-blur-md rounded-full px-4 py-2.5 shadow-2xl border border-[#2C1A10]/12">
          <span className="text-[11px] font-semibold text-[#1A0F0A] truncate">
            Check availability & reserve
          </span>
          <button
            type="button"
            onClick={() => setIsMinimized(false)}
            className="btn-brown py-1.5 px-4 text-[10px] font-semibold flex items-center gap-1 shrink-0"
          >
            <span>Book</span>
            <ArrowRight size={11} />
          </button>
        </div>
      )}

      {/* Full Booking Form - hidden on mobile when minimized */}
      <form
        onSubmit={handleBook}
        className={`bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full p-2.5 sm:p-2 shadow-2xl border border-[#2C1A10]/12 grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[#2C1A10]/8 items-center ${
          isMinimized ? "hidden sm:grid" : "grid"
        }`}
      >
        {/* Stateroom Select */}
        <div className="px-3 py-1.5 col-span-2 sm:col-span-1">
          <label className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#8C6747]">
            <Home size={11} />
            <span>Stateroom</span>
          </label>
          <select
            value={selectedRoom}
            onChange={(e) => setSelectedRoom(e.target.value)}
            className="w-full bg-transparent text-xs font-semibold text-[#1A0F0A] outline-none cursor-pointer mt-0.5 truncate"
          >
            {rooms.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Check In */}
        <div className="px-3 py-1.5">
          <label className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#8C6747]">
            <Calendar size={11} />
            <span>Check In</span>
          </label>
          <ThemedDatePicker
            value={checkIn}
            onChange={handleCheckInChange}
            minDate={todayStr}
            variant="minimal"
            openDirection="up"
            className="mt-0.5"
            aria-label="Check In Date"
          />
        </div>

        {/* Check Out */}
        <div className="px-3 py-1.5">
          <label className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#8C6747]">
            <Calendar size={11} />
            <span>Check Out</span>
          </label>
          <ThemedDatePicker
            value={checkOut}
            onChange={setCheckOut}
            minDate={getOffsetDateString(1, checkIn)}
            variant="minimal"
            openDirection="up"
            className="mt-0.5"
            aria-label="Check Out Date"
          />
        </div>

        {/* Guests */}
        <div className="px-3 py-1.5">
          <label className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#8C6747]">
            <Users size={11} />
            <span>Guests</span>
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full bg-transparent text-xs font-semibold text-[#1A0F0A] outline-none cursor-pointer mt-0.5"
          >
            <option value={1}>1 Guest</option>
            <option value={2}>2 Guests</option>
            <option value={3}>3 Guests</option>
            <option value={4}>4 Guests</option>
          </select>
        </div>

        {/* Submit Reserve Button */}
        <div className="px-2 py-1 col-span-2 sm:col-span-1 flex items-center justify-end">
          <button
            type="submit"
            className="btn-brown w-full py-2 px-4 text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <span>Reserve</span>
            <ArrowRight size={13} />
          </button>
        </div>

      </form>
    </div>
  );
}

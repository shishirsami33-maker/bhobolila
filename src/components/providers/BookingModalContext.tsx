"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface BookingModalContextValue {
  isOpen: boolean;
  preselectedProjectType: string | undefined;
  openBooking: (projectType?: string) => void;
  closeBooking: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function BookingModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedProjectType, setPreselectedProjectType] = useState<
    string | undefined
  >(undefined);

  const openBooking = useCallback((projectType?: string) => {
    setPreselectedProjectType(projectType);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingModalContext.Provider
      value={{ isOpen, preselectedProjectType, openBooking, closeBooking }}
    >
      {children}
    </BookingModalContext.Provider>
  );
}

export function useBookingModal() {
  const ctx = useContext(BookingModalContext);
  if (!ctx) {
    throw new Error("useBookingModal must be used inside BookingModalProvider");
  }
  return ctx;
}

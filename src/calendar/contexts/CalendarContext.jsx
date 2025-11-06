"use client";

import React, { createContext, useContext, useState } from "react";

const CalendarContext = createContext(null);

const WORKING_HOURS = {
  0: { from: 0, to: 0 },
  1: { from: 8, to: 17 },
  2: { from: 8, to: 17 },
  3: { from: 8, to: 17 },
  4: { from: 8, to: 17 },
  5: { from: 8, to: 17 },
  6: { from: 8, to: 12 },
};

const VISIBLE_HOURS = { from: 7, to: 18 };

const CalendarProvider = ({ children, users = [], events = [] }) => {
  const [badgeVariant, setBadgeVariant] = useState("colored");
  const [visibleHours, setVisibleHours] = useState(VISIBLE_HOURS);
  const [workingHours, setWorkingHours] = useState(WORKING_HOURS);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedUserId, setSelectedUserId] = useState("all");
  const [localEvents, setLocalEvents] = useState(events);

  const handleSelectDate = (date) => {
    if (!date) return;
    setSelectedDate(date);
  };

  return (
    <CalendarContext.Provider
      value={{
        selectedDate,
        setSelectedDate: handleSelectDate,
        selectedUserId,
        setSelectedUserId,
        badgeVariant,
        setBadgeVariant,
        users,
        visibleHours,
        setVisibleHours,
        workingHours,
        setWorkingHours,
        events: localEvents,
        setLocalEvents,
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar() {
  const context = useContext(CalendarContext);
  if (!context) {
    throw new Error("useCalendar must be used within a CalendarProvider.");
  }
  return context;
}

export default CalendarProvider;
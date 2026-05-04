'use client';

import { useState } from 'react';

export interface CalendarProps {
  initialMonth?: Date;
  selectedDate?: Date;
  onSelectDate?: (date: Date) => void;
  twoUp?: boolean;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

interface MonthGridProps {
  year: number;
  month: number;
  selectedDate?: Date;
  onSelectDate?: (date: Date) => void;
}

function MonthGrid({ year, month, selectedDate, onSelectDate }: MonthGridProps) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const prevMonthDays = getDaysInMonth(year, month - 1);
  const today = new Date();

  const cells: { day: number; month: number; year: number; isCurrentMonth: boolean }[] = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: prevMonthDays - i, month: month - 1, year, isCurrentMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, month, year, isCurrentMonth: true });
  }
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({ day: d, month: month + 1, year, isCurrentMonth: false });
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-center mb-2">
        <span className="font-body text-calendar-month font-bold text-text-primary">
          {MONTH_NAMES[month]} {year}
        </span>
      </div>
      <div className="grid grid-cols-7 gap-0">
        {WEEKDAYS.map((d, i) => (
          <div key={i} className="flex items-center justify-center h-9 w-9 font-body text-ui font-medium text-text-secondary">
            {d}
          </div>
        ))}
        {cells.map((cell, i) => {
          const date = new Date(cell.year, cell.month, cell.day);
          const isSelected = selectedDate && isSameDay(date, selectedDate);
          const isToday = isSameDay(date, today);

          return (
            <button
              key={i}
              type="button"
              disabled={!cell.isCurrentMonth}
              onClick={() => cell.isCurrentMonth && onSelectDate?.(date)}
              className={`
                flex items-center justify-center h-9 w-9 font-body text-ui rounded-full transition-colors duration-fast ease-snappy
                ${!cell.isCurrentMonth ? 'text-text-muted cursor-default' : 'cursor-pointer hover:bg-brand-pink-light'}
                ${isSelected ? 'bg-brand-magenta text-text-on-brand hover:bg-brand-magenta' : ''}
                ${isToday && !isSelected ? 'font-bold' : ''}
              `}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Calendar({
  initialMonth,
  selectedDate,
  onSelectDate,
  twoUp = false,
}: CalendarProps) {
  const now = initialMonth ?? new Date();
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());

  const goToPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
  const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;

  return (
    <div className="bg-surface rounded-lg p-4 transition-colors duration-slow ease-smooth">
      <div className="flex justify-between items-center mb-2">
        <button
          type="button"
          onClick={goToPrevMonth}
          className="font-body text-h3 text-text-primary hover:text-brand-magenta transition-colors duration-fast ease-snappy px-2 py-1"
          aria-label="Previous month"
        >
          ‹
        </button>
        <div className="flex-1" />
        <button
          type="button"
          onClick={goToNextMonth}
          className="font-body text-h3 text-text-primary hover:text-brand-magenta transition-colors duration-fast ease-snappy px-2 py-1"
          aria-label="Next month"
        >
          ›
        </button>
      </div>

      {twoUp ? (
        <div className="flex gap-6">
          <div className="flex-1">
            <MonthGrid year={currentYear} month={currentMonth} selectedDate={selectedDate} onSelectDate={onSelectDate} />
          </div>
          <div className="w-px bg-border" />
          <div className="flex-1">
            <MonthGrid year={nextYear} month={nextMonth} selectedDate={selectedDate} onSelectDate={onSelectDate} />
          </div>
        </div>
      ) : (
        <MonthGrid year={currentYear} month={currentMonth} selectedDate={selectedDate} onSelectDate={onSelectDate} />
      )}
    </div>
  );
}
/**
 * Schedule Page Component
 * Interactive calendar showing work shift schedule with 2/2 rotation
 */

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import type { Translations } from '../../translations/translations';
import Card from '../ui/Card';
import { SCHEDULE_START_DATE } from '../../config';

interface ScheduleProps {
    /** Translation strings */
    t: Translations;
}

type ShiftType = 'day' | 'night' | 'off';

interface DayInfo {
    dayOfMonth: number;
    isCurrentMonth: boolean;
    isToday: boolean;
    shiftType: ShiftType;
}

/**
 * Calculate shift type for a given date based on 2/2 schedule
 * Cycle: 2 day shifts → 2 off → 2 night shifts → 2 off (8 days total)
 */
function getShiftType(date: Date, startDate: Date): ShiftType {
    const msPerDay = 24 * 60 * 60 * 1000;
    // Compare local calendar dates without losing a day at DST transitions.
    const dayStamp = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    const daysDiff = (dayStamp(date) - dayStamp(startDate)) / msPerDay;

    // Handle dates before start - continue pattern backwards
    const cycleDay = ((daysDiff % 8) + 8) % 8; // Always positive modulo

    if (cycleDay < 2) return 'day';      // Days 0-1: Day shift
    if (cycleDay < 4) return 'off';       // Days 2-3: Off
    if (cycleDay < 6) return 'night';     // Days 4-5: Night shift
    return 'off';                          // Days 6-7: Off
}

/**
 * Get calendar days for a month including padding days from prev/next months
 */
function getCalendarDays(year: number, month: number, startDate: Date): DayInfo[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const offset = (new Date(year, month, 1).getDay() + 6) % 7;
    const dayCount = new Date(year, month + 1, 0).getDate();
    const length = Math.ceil((offset + dayCount) / 7) * 7;

    return Array.from({ length }, (_, i) => {
        const date = new Date(year, month, i + 1 - offset);
        return {
            dayOfMonth: date.getDate(),
            isCurrentMonth: date.getMonth() === month,
            isToday: date.getTime() === today.getTime(),
            shiftType: getShiftType(date, startDate),
        };
    });
}

/** Shift type to Tailwind color class mapping */
const SHIFT_COLORS: Record<ShiftType, string> = {
    day: 'bg-amber-200/90',
    night: 'bg-indigo-300/90',
    off: 'bg-emerald-200/85',
};

/** Shift type to emoji mapping */
const SHIFT_EMOJIS: Record<ShiftType, string> = {
    day: '☀️',
    night: '🌙',
    off: '🏠',
};

export default function Schedule({ t }: ScheduleProps) {
    const [monthIndex, setMonthIndex] = useState(() => {
        const now = new Date();
        return now.getFullYear() * 12 + now.getMonth();
    });
    const year = Math.floor(monthIndex / 12);
    const month = monthIndex % 12;
    const { weekdays, months } = t;
    const calendarDays = useMemo(() =>
        getCalendarDays(year, month, SCHEDULE_START_DATE), [year, month]
    );

    const stepButton = (step: number, label: string, Icon: typeof ChevronLeft) => (
        <button
            type="button"
            onClick={() => setMonthIndex(index => index + step)}
            disabled={monthIndex + step < 100 * 12 || monthIndex + step >= 10000 * 12}
            aria-label={label}
            title={label}
            className="ice-control grid size-9 shrink-0 min-[375px]:size-10 place-items-center rounded-xl disabled:opacity-30"
        >
            <Icon className="size-5" aria-hidden="true" />
        </button>
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const currentShift = getShiftType(today, SCHEDULE_START_DATE);

    const statusMessage = useMemo(() => {
        switch (currentShift) {
            case 'day': return t.scheduleStatusDay;
            case 'night': return t.scheduleStatusNight;
            case 'off': return t.scheduleStatusOff;
        }
    }, [currentShift, t]);

    return (
        <div className="space-y-4">
            <Card className="p-5">
                <h2 className="mb-2 text-xl font-semibold text-[var(--ink)]">{t.scheduleTitle}</h2>
                <p className="text-[var(--ink)]/90">{t.scheduleCopy}</p>
            </Card>

            <Card className="p-4">
                <div className="mb-4 flex items-center gap-1">
                    {stepButton(-12, t.scheduleYearPrev, ChevronsLeft)}
                    {stepButton(-1, t.scheduleMonthPrev, ChevronLeft)}
                    <h3 aria-live="polite" aria-atomic="true" className="flex-1 text-center text-sm min-[360px]:text-base font-semibold tabular-nums leading-tight">
                        {months[month]} <span className="block text-sm font-medium opacity-80">{year}</span>
                    </h3>
                    {stepButton(1, t.scheduleMonthNext, ChevronRight)}
                    {stepButton(12, t.scheduleYearNext, ChevronsRight)}
                </div>

                {/* Weekday headers */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                    {weekdays.map(day => (
                        <div key={day} className="text-center text-xs font-medium text-[var(--ink)]/60 py-1">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-1">
                    {calendarDays.map((dayInfo, idx) => (
                        <div
                            key={idx}
                            className={`
                                relative aspect-square flex flex-col items-center justify-center rounded-lg text-sm leading-4
                                ${dayInfo.isCurrentMonth ? 'text-slate-950' : 'text-slate-950/60 opacity-50'}
                                ${dayInfo.isToday ? 'ring-2 ring-[var(--ink)] ring-offset-1 ring-offset-transparent' : ''}
                                ${SHIFT_COLORS[dayInfo.shiftType]}
                            `}
                        >
                            <span className={`font-medium ${dayInfo.isToday ? 'font-bold' : ''}`}>
                                {dayInfo.dayOfMonth}
                            </span>
                            {dayInfo.isCurrentMonth && (
                                <span className="text-[10px] leading-none mt-0.5">
                                    {SHIFT_EMOJIS[dayInfo.shiftType]}
                                </span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Legend */}
                <div className="flex justify-center flex-wrap gap-3 mt-4 text-xs text-[var(--ink)]/80">
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded bg-amber-200/90"></div>
                        <span>{t.scheduleLegendDay}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded bg-indigo-300/90"></div>
                        <span>{t.scheduleLegendNight}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded bg-emerald-200/85"></div>
                        <span>{t.scheduleLegendOff}</span>
                    </div>
                </div>
            </Card>

            {/* Current status */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <Card festive className="p-4 text-center">
                    <p className="text-lg font-medium text-[var(--ink)]">
                        {statusMessage}
                    </p>
                </Card>
            </motion.div>
        </div>
    );
}

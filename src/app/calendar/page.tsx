"use client";

import { useState } from "react";
import { useTasks } from "@/hooks/useTasks";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
} from "date-fns";
import { cn } from "@/lib/utils";
import { Task } from "@/types";

export default function CalendarPage() {
  const { tasks, loading } = useTasks();
  const [currentDate, setCurrentDate] = useState(new Date());

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const goToToday = () => setCurrentDate(new Date());

  // Generate calendar days
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const dateFormat = "MMMM yyyy";
  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const getTasksForDay = (day: Date): Task[] => {
    return tasks.filter((task) => task.dueDate && isSameDay(task.dueDate, day));
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-4 md:space-y-8 flex flex-col h-full overflow-hidden">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900/50 p-4 md:p-6 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-sm shrink-0 gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Calendar
          </h1>
          <p className="text-slate-400 mt-1">Visualize your deadlines.</p>
        </div>
        <div className="flex items-center space-x-2 md:space-x-4 bg-slate-950 px-2 md:px-4 py-2 rounded-xl border border-slate-800 w-full sm:w-auto justify-between sm:justify-center">
          <button onClick={prevMonth} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={goToToday} className="font-semibold px-4 py-1 hover:bg-slate-800 rounded-lg text-slate-200 transition-colors">
            {format(currentDate, dateFormat)}
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col min-h-0">
        <div className="grid grid-cols-7 border-b border-slate-800 shrink-0">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((dayName) => (
            <div key={dayName} className="p-2 md:p-4 text-center text-xs md:text-sm font-semibold text-slate-400 uppercase tracking-wider">
              {dayName}
            </div>
          ))}
        </div>
        <div 
          className="grid grid-cols-7 flex-1"
          style={{ gridTemplateRows: `repeat(${calendarDays.length / 7}, minmax(0, 1fr))` }}
        >
          {calendarDays.map((day, idx) => {
            const dayTasks = getTasksForDay(day);
            const isCurrentMonth = isSameMonth(day, monthStart);

            return (
              <div
                key={day.toString()}
                className={cn(
                  "border-r border-b border-slate-800/50 p-2 overflow-hidden transition-colors hover:bg-slate-800/20",
                  !isCurrentMonth && "bg-slate-950/50 opacity-50",
                  idx % 7 === 6 && "border-r-0"
                )}
              >
                <div className="flex items-center justify-between px-2 pt-1">
                  <span
                    className={cn(
                      "text-sm font-medium w-8 h-8 flex items-center justify-center rounded-full transition-transform",
                      isToday(day)
                        ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 font-bold scale-110"
                        : "text-slate-300"
                    )}
                  >
                    {format(day, "d")}
                  </span>
                  {dayTasks.length > 0 && (
                    <span className="text-xs font-semibold text-slate-500">{dayTasks.length}</span>
                  )}
                </div>
                <div className="mt-2 space-y-1 custom-scrollbar overflow-y-auto max-h-[80px]">
                  {dayTasks.map((t) => (
                    <div
                      key={t.id}
                      className={cn(
                        "text-xs px-2 py-1 rounded truncate transition-colors animate-in fade-in",
                        t.status === "Done" ? "bg-slate-800 text-slate-500 line-through" :
                        t.priority === "High" ? "bg-red-500/20 text-red-300 border border-red-500/20" :
                        "bg-indigo-500/20 text-indigo-300 border border-indigo-500/20"
                      )}
                      title={t.title}
                    >
                      {t.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

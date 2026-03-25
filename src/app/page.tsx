"use client";

import { useTasks } from "@/hooks/useTasks";
import { Loader2, PlusCircle, CheckCircle, Clock, AlertTriangle, Cpu } from "lucide-react";
import { format, isToday, isPast, isFuture } from "date-fns";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { tasks, loading } = useTasks();

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  const todayTasks = tasks.filter((t) => t.dueDate && isToday(t.dueDate));
  const overdueTasks = tasks.filter((t) => t.dueDate && isPast(t.dueDate) && !isToday(t.dueDate) && t.status !== "Done");
  const completionRate = tasks.length > 0 ? Math.round((tasks.filter(t => t.status === "Done").length / tasks.length) * 100) : 0;

  return (
    <div className="p-4 md:p-8 w-full max-w-7xl mx-auto space-y-6 md:space-y-8 pb-32">
      {/* <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900/50 p-5 md:p-6 rounded-3xl border border-slate-800/80 shadow-2xl backdrop-blur-xl gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400">
            Overview
          </h1>
          <p className="text-slate-400 font-medium mt-1">Here is the status of your tasks.</p>
        </div>
      </header> */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-transform shadow-xl shadow-indigo-500/5">
          <div className="absolute -top-4 -right-4 p-4 opacity-10">
            <CheckCircle className="w-32 h-32" />
          </div>
          <p className="text-indigo-400 font-bold mb-2 flex items-center text-sm uppercase tracking-wider">
            <CheckCircle className="w-5 h-5 mr-2" /> Completion Rate
          </p>
          <div className="text-5xl font-extrabold text-white mt-4">{completionRate}%</div>
          <div className="w-full bg-slate-800/50 h-2 mt-6 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-full transition-all duration-1000 rounded-full" style={{ width: `${completionRate}%` }} />
          </div>
        </div>

        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-transform shadow-xl shadow-emerald-500/5">
          <div className="absolute -top-4 -right-4 p-4 opacity-10">
            <Clock className="w-32 h-32" />
          </div>
          <p className="text-emerald-400 font-bold mb-2 flex items-center text-sm uppercase tracking-wider">
            <Clock className="w-5 h-5 mr-2" /> Due Today
          </p>
          <div className="text-5xl font-extrabold text-white mt-4">{todayTasks.length}</div>
          <p className="text-xs font-bold text-emerald-500/80 mt-4 line-clamp-1 bg-emerald-500/10 px-3 py-1.5 rounded-lg w-fit max-w-full">
            {todayTasks.length > 0 ? todayTasks[0].title : "All clear for today!"}
          </p>
        </div>

        <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-transform shadow-xl shadow-red-500/5">
          <div className="absolute -top-4 -right-4 p-4 opacity-10">
            <AlertTriangle className="w-32 h-32" />
          </div>
          <p className="text-red-400 font-bold mb-2 flex items-center text-sm uppercase tracking-wider">
            <AlertTriangle className="w-5 h-5 mr-2" /> Overdue
          </p>
          <div className="text-5xl font-extrabold text-white mt-4">{overdueTasks.length}</div>
          <p className="text-xs font-bold text-red-400/80 mt-4 line-clamp-1 bg-red-500/10 px-3 py-1.5 rounded-lg w-fit max-w-full">
            {overdueTasks.length > 0 ? "Requires your attention" : "Everything is on schedule"}
          </p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 md:p-8 shadow-2xl">
        <h2 className="text-xl font-extrabold mb-6 flex items-center text-slate-100">
          <Cpu className="w-6 h-6 mr-2 text-indigo-400" /> Recent Tasks
        </h2>
        {tasks.length === 0 ? (
          <div className="text-center py-10 text-slate-500">
            No tasks found. Get started by creating a new one!
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.slice(0, 5).map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/50 border border-slate-800/80 transition-colors"
              >
                <div className="min-w-0 pr-4">
                  <h3 className={cn("font-bold truncate text-[15px]", task.status === "Done" ? "text-slate-500 line-through" : "text-slate-200")}>
                    {task.title}
                  </h3>
                  <div className="text-[11px] font-bold text-slate-500 mt-1.5 flex items-center space-x-2">
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-md uppercase tracking-wider",
                        task.status === "Done" ? "bg-emerald-500/10 text-emerald-400" :
                          task.status === "InProgress" ? "bg-amber-500/10 text-amber-400" : "bg-slate-800 text-slate-400"
                      )}
                    >
                      {task.status}
                    </span>
                  </div>
                  <div className="min-w-0 pr-4 text-[11px] font-bold text-slate-500 mt-1.5 flex items-center space-x-2 uppercase tracking-wider">
                    <span>Priority : {task.priority}</span>
                  </div>
                  <div className="min-w-0 pr-4 text-[11px] font-bold text-slate-500 mt-1.5 flex items-center space-x-2 uppercase tracking-wider">
                    {task.dueDate && (
                      <span>
                        Due Date: {format(task.dueDate, "yyyy/MM/dd")}
                      </span>
                    )}
                  </div>
                </div>
                {task.progress > 0 && task.status !== "Done" && (
                  <div className="w-20 sm:w-28 shrink-0">
                    <div className="flex justify-between text-[10px] font-bold mb-1 text-slate-400">
                      <span>Progress</span>
                      <span>{task.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1.5">
                      <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${task.progress}%` }} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

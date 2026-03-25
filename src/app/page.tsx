"use client";

import { useTasks } from "@/hooks/useTasks";
import { Loader2, PlusCircle, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { isToday, isPast, isFuture } from "date-fns";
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
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex justify-between items-center bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-sm">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Dashboard
          </h1>
          <p className="text-slate-400 mt-1">Here is the status of your tasks.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <CheckCircle className="w-24 h-24" />
          </div>
          <p className="text-indigo-400 font-medium mb-2 flex items-center">
            <CheckCircle className="w-5 h-5 mr-2" /> Completion Rate
          </p>
          <div className="text-4xl font-bold text-white">{completionRate}%</div>
          <div className="w-full bg-slate-800/50 h-2 mt-4 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-full transition-all duration-1000" style={{ width: `${completionRate}%` }} />
          </div>
        </div>

        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Clock className="w-24 h-24" />
          </div>
          <p className="text-emerald-400 font-medium mb-2 flex items-center">
            <Clock className="w-5 h-5 mr-2" /> Due Today
          </p>
          <div className="text-4xl font-bold text-white">{todayTasks.length}</div>
          <p className="text-sm text-emerald-500/80 mt-2 line-clamp-1">
            {todayTasks.length > 0 ? todayTasks[0].title : "All clear for today!"}
          </p>
        </div>

        <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <AlertTriangle className="w-24 h-24" />
          </div>
          <p className="text-red-400 font-medium mb-2 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" /> Overdue Tasks
          </p>
          <div className="text-4xl font-bold text-white">{overdueTasks.length}</div>
          <p className="text-sm text-red-500/80 mt-2">
            {overdueTasks.length > 0 ? "Requires your attention" : "Everything is on schedule"}
          </p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <h2 className="text-xl font-bold mb-4 flex items-center text-slate-200">
          <PlusCircle className="w-5 h-5 mr-2 text-indigo-400" /> Recent Tasks
        </h2>
        {tasks.length === 0 ? (
          <div className="text-center py-10 text-slate-500">
            No tasks found. Get started by creating a new one!
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.slice(0, 5).map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-indigo-500/50 transition-colors"
              >
                <div>
                  <h3 className={cn("font-medium", task.status === "Done" ? "text-slate-500 line-through" : "text-slate-200")}>
                    {task.title}
                  </h3>
                  <div className="text-xs text-slate-500 mt-1 flex items-center space-x-3">
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full",
                        task.status === "Done" ? "bg-emerald-500/10 text-emerald-400" :
                        task.status === "InProgress" ? "bg-amber-500/10 text-amber-400" : "bg-slate-800 text-slate-400"
                      )}
                    >
                      {task.status}
                    </span>
                    <span>{task.priority} Priority</span>
                  </div>
                </div>
                {task.progress !== undefined && (
                  <div className="w-24">
                    <div className="flex justify-between text-xs mb-1 text-slate-400">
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

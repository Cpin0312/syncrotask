"use client";

import { useState } from "react";
import { useTasks } from "@/hooks/useTasks";
import { ChevronLeft, ChevronRight, Loader2, Plus, Calendar as CalendarIcon, Flame, ArrowRight, Trash2, CheckCircle2, Circle } from "lucide-react";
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
import { TaskModal } from "@/components/tasks/TaskModal";
import { Task } from "@/types";

export default function CalendarPage() {
  const { tasks, loading, addTask, updateTask, deleteTask } = useTasks();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const defaultTask: Partial<Task> = {
    title: "",
    description: "",
    status: "Todo",
    priority: "Mid",
    progress: 0,
    startDate: new Date(),
    // dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),
    dueDate: new Date(),
  };

  const [newTask, setNewTask] = useState<Partial<Task>>(defaultTask);

  const openNewTaskModal = (date?: Date) => {
    setEditingTaskId(null);
    setNewTask({
      ...defaultTask,
      startDate: date || selectedDate,
      dueDate: date || selectedDate,
    });
    setIsModalOpen(true);
  };

  const openEditTaskModal = (task: Task, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setEditingTaskId(task.id);
    setNewTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title) return;
    if (editingTaskId) {
      await updateTask(editingTaskId, newTask);
    } else {
      await addTask(newTask);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (taskId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (window.confirm("Are you sure you want to delete this task?")) {
      await deleteTask(taskId);
    }
  };

  const toggleTaskStatus = async (task: Task, e: React.MouseEvent) => {
    e.stopPropagation();
    const newStatus = task.status === "Done" ? "Todo" : "Done";
    const newProgress = task.status === "Done" ? 0 : 100;
    await updateTask(task.id, { status: newStatus, progress: newProgress });
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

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

  const selectedDayTasks = getTasksForDay(selectedDate);

  const priorityColors = {
    Low: "text-emerald-400 bg-emerald-500/10",
    Mid: "text-amber-400 bg-amber-500/10",
    High: "text-red-400 bg-red-500/10",
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="md:p-4 w-full max-w-lg mx-auto flex-1 flex flex-col h-full relative">

      {/* Fixed top calendar section matching iPhone style implicitly */}
      <div className="bg-slate-900 md:border md:border-slate-800 md:rounded-3xl shadow-xl flex-shrink-0 relative z-20">
        <header className="flex justify-between items-center p-4">
          <div>
            <h1 className="text-xl font-bold text-white flex items-center">
              {format(currentDate, dateFormat)}
            </h1>
          </div>
          <div className="flex items-center space-x-1">
            <button onClick={goToToday} className="px-3 py-1.5 mr-2 text-sm font-semibold rounded-lg text-indigo-400 hover:bg-slate-800 transition-colors">
              Today
            </button>
            <button onClick={prevMonth} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={nextMonth} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Day Headers */}
        <div className="grid grid-cols-7 border-b border-slate-800/80">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((dayName) => (
            <div key={dayName} className="pb-2 text-center text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              {dayName}
            </div>
          ))}
        </div>

        {/* Days Grid - strict height for the month block so it doesn't shift wildly */}
        <div className="grid grid-cols-7 p-1 pb-3">
          {calendarDays.map((day, idx) => {
            const dayTasks = getTasksForDay(day);
            const isCurrentMonth = isSameMonth(day, monthStart);
            const isSelected = isSameDay(day, selectedDate);
            const today = isToday(day);

            return (
              <div
                key={day.toString()}
                onClick={() => {
                  setSelectedDate(day);
                  if (!isSameMonth(day, currentDate)) {
                    setCurrentDate(day);
                  }
                }}
                className={cn(
                  "p-1 flex flex-col items-center justify-start h-12 relative cursor-pointer active:scale-95 transition-all group",
                  !isCurrentMonth && "opacity-40"
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 flex items-center justify-center rounded-full text-[15px] font-medium transition-all",
                    isSelected ? "bg-white text-slate-900 shadow-md font-bold" :
                      today ? "text-indigo-400 font-bold bg-indigo-500/10" :
                        "text-slate-200 group-hover:bg-slate-800/80"
                  )}
                >
                  {format(day, "d")}
                </div>

                {/* Event Dots underneath the day */}
                <div className="flex gap-0.5 mt-0.5">
                  {dayTasks.slice(0, 3).map((t, i) => (
                    <div
                      key={t.id + i}
                      className={cn(
                        "w-1 h-1 rounded-full",
                        t.priority === "High" ? "bg-red-400" :
                          t.status === "Done" ? "bg-slate-600" : "bg-indigo-400"
                      )}
                    />
                  ))}
                  {dayTasks.length > 3 && (
                    <div className="w-1 h-1 rounded-full bg-slate-500" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Day Tasks Scrollable List */}
      <div className="flex-1 overflow-y-auto bg-transparent pb-32">
        <div className="px-5 py-4 flex justify-between items-end sticky top-0 bg-slate-950/90 backdrop-blur-xl z-10 border-b border-slate-800/40">
          <h2 className="text-lg font-bold text-white tracking-tight flex items-baseline">
            {format(selectedDate, "EEEE")}
            <span className="text-sm font-medium text-slate-400 ml-2">
              {format(selectedDate, "MMM d")}
            </span>
          </h2>
          <button
            onClick={() => openNewTaskModal(selectedDate)}
            className="w-8 h-8 bg-indigo-500 hover:bg-indigo-400 text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/20 transition-transform active:scale-90"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-2 space-y-3">
          {selectedDayTasks.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-slate-500 text-[15px] font-medium">No events</div>
              <p className="text-slate-600 text-xs mt-1">Tap + to add a task.</p>
            </div>
          ) : (
            selectedDayTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => openEditTaskModal(task)}
                className={cn(
                  "group flex items-start p-4 bg-slate-900 rounded-2xl border border-slate-800/80 cursor-pointer active:scale-[0.98] transition-all overflow-hidden relative shadow-lg shadow-black/20",
                  task.status === "Done" ? "opacity-60" : ""
                )}
              >
                {/* Left Priority Bar */}
                <div className={cn(
                  "absolute left-0 top-0 bottom-0 w-1",
                  task.priority === "High" ? "bg-red-500" :
                    task.priority === "Mid" ? "bg-amber-500" : "bg-indigo-500"
                )} />

                <div className="flex items-start gap-3 w-full ml-1">
                  <button
                    onClick={(e) => toggleTaskStatus(task, e)}
                    className="mt-0.5 shrink-0 text-slate-400 hover:text-indigo-400 transition-colors focus:outline-none"
                  >
                    {task.status === "Done" ? (
                      <CheckCircle2 className="w-6 h-6 text-indigo-500" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <h3 className={cn("text-[15px] font-bold truncate", task.status === "Done" ? "text-slate-400 line-through" : "text-white")}>
                      {task.title}                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-md uppercase tracking-wider text-[11px] font-bold text-slate-400"
                        )}
                      >
                        {task.status}
                      </span>
                    </h3>
                    <div className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "px-1.5 py-0.5 rounded-[4px] font-bold text-[9px] uppercase",
                          priorityColors[task.priority]
                        )}
                      >
                        {task.priority}
                      </span>
                      {task.dueDate && (
                        <div className="flex items-center bg-slate-800/50 px-2 py-1 rounded-md text-slate-300 font-medium">
                          <CalendarIcon className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                          {isToday(task.dueDate) ? <span className="text-red-400">Today</span> : format(task.dueDate, "yyyy/MM/dd")}
                        </div>
                      )}

                      {task.progress > 0 && task.status !== "Done" && (
                        <div className="flex items-center gap-2 max-w-[100px] w-full ml-auto sm:ml-0">
                          <div className="flex-1 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${task.progress}%` }} />
                          </div>
                          <span className="text-[10px] font-bold text-slate-500 w-6">{task.progress}%</span>
                        </div>
                      )}
                      {/* {task.description && <span className="truncate max-w-[120px]">{task.description}</span>} */}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        onDelete={handleDelete}
        task={newTask}
        setTask={setNewTask}
        editingTaskId={editingTaskId}
      />
    </div>
  );
}

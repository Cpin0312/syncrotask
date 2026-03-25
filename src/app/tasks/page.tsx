"use client";

import { useState } from "react";
import { useTasks } from "@/hooks/useTasks";
import { Task, TaskPriority, TaskStatus } from "@/types";
import { Loader2, Plus, Calendar as CalendarIcon, CheckCircle2, Circle, Flame, ArrowRight, Trash2, X } from "lucide-react";
import { format, isToday } from "date-fns";
import { cn } from "@/lib/utils";

export default function TasksPage() {
  const { tasks, loading, addTask, updateTask, deleteTask } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const defaultTask: Partial<Task> = {
    title: "",
    description: "",
    status: "Todo",
    priority: "Mid",
    progress: 0,
    startDate: new Date(),
    dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),
  };

  const [newTask, setNewTask] = useState<Partial<Task>>(defaultTask);

  const openNewTaskModal = () => {
    setEditingTaskId(null);
    setNewTask(defaultTask);
    setIsModalOpen(true);
  };

  const openEditTaskModal = (task: Task) => {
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
    setNewTask(defaultTask);
  };

  const handleDateChange = (field: "startDate" | "dueDate", value: string) => {
    setNewTask({
      ...newTask,
      [field]: value ? new Date(value + "T00:00:00") : undefined
    });
  };

  const formatDateValue = (date?: Date) => {
    if (!date) return "";
    return format(date, "yyyy-MM-dd");
  };

  const toggleTaskStatus = async (task: Task, e: React.MouseEvent) => {
    e.stopPropagation();
    const newStatus = task.status === "Done" ? "Todo" : "Done";
    const newProgress = task.status === "Done" ? 0 : 100;
    await updateTask(task.id, { status: newStatus, progress: newProgress });
  };

  const handleDelete = async (taskId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this task?")) {
      await deleteTask(taskId);
    }
  };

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
    <div className="p-4 md:p-8 w-full max-w-5xl mx-auto flex-1 flex flex-col space-y-6 h-full relative">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900/50 p-5 md:p-6 rounded-3xl border border-slate-800/80 shadow-2xl backdrop-blur-xl gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400">
            My Tasks
          </h1>
          <p className="text-slate-400 font-medium mt-1">Tap to edit, check to complete.</p>
        </div>
        <button
          onClick={openNewTaskModal}
          className="flex items-center px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white rounded-2xl transition-all active:scale-[0.97] shadow-xl shadow-indigo-600/20 w-full sm:w-auto justify-center font-bold text-[15px]"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Task
        </button>
      </header>

      <div className="flex-1 overflow-x-hidden overflow-y-auto pb-6 custom-scrollbar">
        {tasks.length === 0 && (
          <div className="text-center py-20 text-slate-500 flex flex-col items-center justify-center bg-slate-900/30 rounded-3xl border border-slate-800/50 border-dashed m-1">
            <CheckCircle2 className="w-16 h-16 mb-4 opacity-20 text-indigo-400" />
            <p className="text-lg font-medium text-slate-300">All caught up!</p>
            <p className="text-sm mt-1">Create a task to get started.</p>
          </div>
        )}
        
        <div className="grid grid-cols-1 gap-3 md:gap-4 p-1">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => openEditTaskModal(task)}
              className={cn(
                "group flex items-start sm:items-center justify-between p-4 md:p-5 bg-slate-900/80 backdrop-blur border border-slate-800/60 rounded-3xl cursor-pointer hover:border-indigo-500/50 hover:bg-slate-800/50 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 active:scale-[0.99]",
                task.status === "Done" ? "opacity-60 grayscale-[0.5]" : ""
              )}
            >
              <div className="flex items-start sm:items-center gap-4 w-full">
                {/* Instant Check Button */}
                <button
                  onClick={(e) => toggleTaskStatus(task, e)}
                  className="mt-0.5 sm:mt-0 shrink-0 text-slate-400 hover:text-indigo-400 transition-colors focus:outline-none"
                >
                  {task.status === "Done" ? (
                    <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-500 fill-indigo-500/20" />
                  ) : (
                    <Circle className="w-7 h-7 sm:w-8 sm:h-8" />
                  )}
                </button>

                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 mb-1">
                    <h3 className={cn("text-[17px] font-bold truncate", task.status === "Done" ? "text-slate-400 line-through" : "text-slate-100")}>
                      {task.title}
                    </h3>
                    <span
                      className={cn(
                        "hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-bold rounded-lg shrink-0 w-max",
                        priorityColors[task.priority]
                      )}
                    >
                      {task.priority === "High" && <Flame className="w-3 h-3 mr-1" />}
                      {task.priority}
                    </span>
                  </div>
                  
                  <div className="flex items-center text-xs text-slate-400/80 gap-3">
                    {task.description && (
                      <span className="hidden md:inline-block max-w-[200px] truncate mr-2">
                        {task.description}
                      </span>
                    )}
                    {task.dueDate && (
                      <div className="flex items-center bg-slate-800/50 px-2 py-1 rounded-md text-slate-300 font-medium">
                        <CalendarIcon className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                        {isToday(task.dueDate) ? <span className="text-red-400">Today</span> : format(task.dueDate, "MMM d")}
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
                    <span className={cn("sm:hidden ml-auto px-2 py-0.5 text-[10px] font-bold rounded-md shrink-0", priorityColors[task.priority])}>
                      {task.priority}
                    </span>
                  </div>
                </div>

                <div className="hidden md:flex shrink-0 ml-4 items-center">
                  <button
                    onClick={(e) => handleDelete(task.id, e)}
                    className="p-3 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all cursor-pointer opacity-0 group-hover:opacity-100 focus:opacity-100 mr-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="p-2 text-slate-600 group-hover:text-indigo-400 transition-colors group-hover:translate-x-1">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modern Card Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm sm:p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 sm:rounded-3xl rounded-t-3xl w-full max-w-lg shadow-2xl animate-in slide-in-from-bottom flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-slate-800/60 shrink-0">
              <h2 className="text-xl font-extrabold text-white">
                {editingTaskId ? "Edit Task" : "New Task"}
              </h2>
              <div className="flex items-center space-x-2">
                {editingTaskId && (
                  <button 
                    type="button"
                    onClick={(e) => { handleDelete(editingTaskId, e); setIsModalOpen(false); }}
                    className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-colors sm:hidden"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
                <button onClick={() => setIsModalOpen(false)} className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors rounded-xl">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <form onSubmit={handleSaveTask} className="p-6 space-y-5 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">Title</label>
                <input
                  type="text"
                  required
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-2xl px-5 py-3.5 text-slate-100 font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                  placeholder="e.g. Schedule team meeting"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-2xl px-5 py-3.5 text-slate-100 text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all min-h-[100px] resize-none"
                  placeholder="Notes, links, or details..."
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">Start</label>
                  <input
                    type="date"
                    value={formatDateValue(newTask.startDate)}
                    onChange={(e) => handleDateChange("startDate", e.target.value)}
                    className="w-full bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">Due</label>
                  <input
                    type="date"
                    value={formatDateValue(newTask.dueDate)}
                    onChange={(e) => handleDateChange("dueDate", e.target.value)}
                    className="w-full bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">Priority</label>
                  <div className="relative">
                    <select
                      value={newTask.priority}
                      onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as TaskPriority })}
                      className="w-full appearance-none bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 pr-10 text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    >
                      <option value="Low">Low</option>
                      <option value="Mid">Medium</option>
                      <option value="High">High ⚠️</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">Status</label>
                  <select
                    value={newTask.status}
                    onChange={(e) => setNewTask({ ...newTask, status: e.target.value as TaskStatus })}
                    className="w-full appearance-none bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 pr-10 text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="Todo">Todo</option>
                    <option value="InProgress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>

              {newTask.status !== "Done" && (
                <div>
                  <div className="flex justify-between items-center mb-2 ms-1">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Progress</label>
                    <span className="text-xs font-bold text-indigo-400">{newTask.progress}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={newTask.progress}
                    onChange={(e) => setNewTask({ ...newTask, progress: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>
              )}

            </form>
            <div className="p-4 md:p-6 border-t border-slate-800/60 shrink-0 bg-slate-900/50 sm:rounded-b-3xl">
              <button
                type="submit"
                onClick={handleSaveTask}
                className="w-full py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl transition-all active:scale-[0.98] shadow-xl shadow-indigo-500/20 font-extrabold text-base flex justify-center items-center"
              >
                {editingTaskId ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

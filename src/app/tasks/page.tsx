"use client";

import { useState } from "react";
import { useTasks } from "@/hooks/useTasks";
import { Task, TaskPriority, TaskStatus } from "@/types";
import { Loader2, Plus, Calendar as CalendarIcon, Clock, CheckCircle2, X, Trash2, Pencil } from "lucide-react";
import { format } from "date-fns";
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

  const statusColors = {
    Todo: "bg-slate-800 text-slate-400 border-slate-700",
    InProgress: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Done: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };

  const priorityColors = {
    Low: "bg-emerald-500/10 text-emerald-400",
    Mid: "bg-amber-500/10 text-amber-400",
    High: "bg-red-500/10 text-red-400",
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 w-full max-w-7xl mx-auto flex-1 flex flex-col space-y-6 h-full min-h-0 relative">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-sm gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Tasks
          </h1>
          <p className="text-slate-400 mt-1">Manage your detailed tasks and progress.</p>
        </div>
        <button
          onClick={openNewTaskModal}
          className="flex items-center px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-transform active:scale-95 shadow-lg shadow-indigo-500/20 w-full sm:w-auto justify-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Task
        </button>
      </header>

      <div className="flex-1 overflow-auto bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl relative custom-scrollbar">
        {tasks.length === 0 && (
          <div className="text-center py-12 text-slate-500 flex flex-col items-center justify-center">
            <CheckCircle2 className="w-12 h-12 mb-4 opacity-20" />
            All caught up. Create a task to get started!
          </div>
        )}
        
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="group flex flex-col lg:flex-row lg:items-center justify-between p-4 bg-slate-950/50 border border-slate-800 rounded-xl hover:border-indigo-500/50 transition-colors gap-4"
            >
              {/* Title & Desc */}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-slate-200 truncate">{task.title}</div>
                {task.description && (
                  <div className="text-sm text-slate-500 mt-1 line-clamp-1">{task.description}</div>
                )}
                
                {/* Mobile Extra details row */}
                <div className="flex items-center gap-3 mt-3 lg:hidden text-xs text-slate-400">
                  <div className="flex items-center">
                    <CalendarIcon className="w-4 h-4 mr-1 opacity-50" />
                    {task.dueDate ? format(task.dueDate, "MMM d, yyyy") : "N/A"}
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex flex-wrap lg:flex-nowrap items-center gap-3">
                <select
                  value={task.status}
                  onChange={(e) => updateTask(task.id, { status: e.target.value as TaskStatus })}
                  className={cn("px-3 py-1.5 text-xs font-semibold rounded-full border bg-transparent", statusColors[task.status])}
                >
                  <option value="Todo" className="bg-slate-900 text-slate-300">Todo</option>
                  <option value="InProgress" className="bg-slate-900 text-slate-300">In Progress</option>
                  <option value="Done" className="bg-slate-900 text-slate-300">Done</option>
                </select>

                <select
                  value={task.priority}
                  onChange={(e) => updateTask(task.id, { priority: e.target.value as TaskPriority })}
                  className={cn("px-3 py-1.5 text-xs font-semibold rounded-full border border-transparent bg-transparent", priorityColors[task.priority])}
                >
                  <option value="Low" className="bg-slate-900 text-slate-300">Low</option>
                  <option value="Mid" className="bg-slate-900 text-slate-300">Mid</option>
                  <option value="High" className="bg-slate-900 text-slate-300">High</option>
                </select>

                <div className="w-full sm:w-32 flex items-center gap-3 group/progress">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={task.progress}
                    onChange={(e) => updateTask(task.id, { progress: Number(e.target.value) })}
                    className="flex-1 accent-indigo-500 opacity-80 group-hover/progress:opacity-100 transition-opacity cursor-pointer"
                  />
                  <span className="text-xs text-slate-400 w-8 text-right">{task.progress}%</span>
                </div>

                <div className="hidden lg:flex text-sm text-slate-400 items-center w-36 overflow-hidden">
                  <CalendarIcon className="w-4 h-4 mr-2 opacity-50 shrink-0" />
                  <span className="truncate">{task.dueDate ? format(task.dueDate, "MMM d, yyyy") : "N/A"}</span>
                </div>

                <div className="ml-auto flex items-center space-x-1 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openEditTaskModal(task)}
                    className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-lg transition-colors"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-slate-800">
              <h2 className="text-xl font-bold text-white">
                {editingTaskId ? "Edit Task" : "Create New Task"}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveTask} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  placeholder="What needs to be done?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[80px]"
                  placeholder="Add more details..."
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={formatDateValue(newTask.startDate)}
                    onChange={(e) => handleDateChange("startDate", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Due Date</label>
                  <input
                    type="date"
                    value={formatDateValue(newTask.dueDate)}
                    onChange={(e) => handleDateChange("dueDate", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as TaskPriority })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  >
                    <option value="Low">Low</option>
                    <option value="Mid">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Status</label>
                  <select
                    value={newTask.status}
                    onChange={(e) => setNewTask({ ...newTask, status: e.target.value as TaskStatus })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  >
                    <option value="Todo">Todo</option>
                    <option value="InProgress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-transform active:scale-95 shadow-lg shadow-indigo-500/20"
                >
                  {editingTaskId ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

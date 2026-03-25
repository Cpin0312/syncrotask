import { Task, TaskPriority, TaskStatus } from "@/types";
import { format } from "date-fns";
import { X, Trash2 } from "lucide-react";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (e: React.FormEvent) => Promise<void>;
  onDelete?: (taskId: string, e: React.MouseEvent) => Promise<void>;
  task: Partial<Task>;
  setTask: (task: Partial<Task>) => void;
  editingTaskId: string | null;
}

export function TaskModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  task,
  setTask,
  editingTaskId,
}: TaskModalProps) {
  if (!isOpen) return null;

  const handleDateChange = (field: "startDate" | "dueDate", value: string) => {
    setTask({
      ...task,
      [field]: value ? new Date(value + "T00:00:00") : undefined,
    });
  };

  const formatDateValue = (date?: Date) => {
    if (!date) return "";
    return format(date, "yyyy-MM-dd");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-3 pb-safe sm:p-4 animate-in fade-in duration-200 cursor-default">
      <div className="bg-slate-900 border border-slate-800 sm:rounded-3xl rounded-t-3xl w-full max-w-lg shadow-2xl animate-in slide-in-from-bottom flex flex-col max-h-[85dvh] sm:max-h-[90vh]">
        <div className="flex justify-between items-center p-5 sm:p-6 border-b border-slate-800/60 shrink-0">
          <h2 className="text-xl font-extrabold text-white">
            {editingTaskId ? "Edit Task" : "New Task"}
          </h2>
          <div className="flex items-center space-x-2">
            {editingTaskId && onDelete && (
              <button
                type="button"
                onClick={(e) => {
                  onDelete(editingTaskId, e);
                  onClose();
                }}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-colors sm:hidden"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors rounded-xl"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={onSave} className="p-5 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1 custom-scrollbar">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">
              Title
            </label>
            <input
              type="text"
              required
              value={task.title || ""}
              onChange={(e) => setTask({ ...task, title: e.target.value })}
              className="w-full bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-2xl px-4 py-3 text-base sm:text-sm text-slate-100 font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
              placeholder="e.g. Schedule team meeting"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">
              Description
            </label>
            <textarea
              value={task.description || ""}
              onChange={(e) => setTask({ ...task, description: e.target.value })}
              className="w-full bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-2xl px-4 py-3 text-base sm:text-sm text-slate-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all min-h-[80px] sm:min-h-[100px] resize-none"
              placeholder="Notes, links, or details..."
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">
                Start
              </label>
              <input
                type="date"
                value={formatDateValue(task.startDate)}
                onChange={(e) => handleDateChange("startDate", e.target.value)}
                // className="w-full bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-[16px] sm:text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                className="w-full appearance-none bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 pr-8 text-[16px] sm:text-sm text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"

              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">
                Due
              </label>
              <input
                type="date"
                value={formatDateValue(task.dueDate)}
                onChange={(e) => handleDateChange("dueDate", e.target.value)}
                // className="w-full bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-[16px] sm:text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                className="w-full appearance-none bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 pr-8 text-[16px] sm:text-sm text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">
                Priority
              </label>
              <div className="relative">
                <select
                  value={task.priority}
                  onChange={(e) =>
                    setTask({ ...task, priority: e.target.value as TaskPriority })
                  }
                  className="w-full appearance-none bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 pr-8 text-[16px] sm:text-sm text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="Low">Low</option>
                  <option value="Mid">Medium</option>
                  <option value="High">High ⚠️</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ms-1">
                Status
              </label>
              <select
                value={task.status}
                onChange={(e) =>
                  setTask({ ...task, status: e.target.value as TaskStatus })
                }
                className="w-full appearance-none bg-slate-950/50 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 pr-8 text-[16px] sm:text-sm text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="Todo">Todo</option>
                <option value="InProgress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
          </div>

          {(task.status !== "Done" && task.status !== "Todo") && (
            <div>
              <div className="flex justify-between items-center mb-2 ms-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Progress
                </label>
                <span className="text-xs font-bold text-indigo-400">
                  {task.progress || 0}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={task.progress || 0}
                onChange={(e) =>
                  setTask({ ...task, progress: Number(e.target.value) })
                }
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          )}
        </form>
        <div className="p-4 sm:p-6 border-t border-slate-800/60 shrink-0 bg-slate-900/50 sm:rounded-b-3xl flex gap-3 pb-safe">
          {editingTaskId && onDelete && (
            <button
              type="button"
              onClick={(e) => {
                onDelete(editingTaskId, e);
                onClose();
              }}
              className="hidden sm:flex p-4 px-6 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-2xl transition-colors shrink-0"
              title="Delete Task"
            >
              <Trash2 className="w-6 h-6" />
            </button>
          )}
          <button
            type="submit"
            onClick={onSave}
            className="flex-1 w-full py-4 bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white rounded-2xl transition-all active:scale-[0.98] shadow-xl font-extrabold text-base flex justify-center items-center"
          >
            {editingTaskId ? "Save Changes" : "Create Task"}
          </button>
        </div>
      </div>
    </div>
  );
}

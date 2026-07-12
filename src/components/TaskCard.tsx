import Link from "next/link";
import { Task } from "@/src/types/task";
import { Calendar, Trash2, ArrowUpRight, AlertCircle, Bookmark } from "lucide-react";

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onDelete }: TaskCardProps) {
  const getLocalDateString = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const todayStr = getLocalDateString(new Date());
  const isDeadlineToday = task.deadline === todayStr;

  const formatDateDisplay = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const getPriorityClasses = (priority: Task["priority"]) => {
    switch (priority) {
      case "High":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "Medium":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Low":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div 
      id={`task-card-${task.id}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-md"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${getPriorityClasses(task.priority)}`}>
              {task.priority} Priority
            </span>
            {isDeadlineToday && (
              <span 
                id={`task-today-badge-${task.id}`}
                className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-700 animate-pulse"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                Deadline Hari Ini
              </span>
            )}
          </div>
        </div>

        <div className="mt-3.5">
          <h3 className="line-clamp-1 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
            {task.title}
          </h3>
          <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-500">
            <Bookmark className="h-3.5 w-3.5 text-slate-400" />
            <span>{task.course}</span>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-slate-600">
          {task.description || "Tidak ada deskripsi."}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-500">
          <Calendar className="h-4 w-4 text-slate-400" />
          <span className="text-xs font-medium">
            {formatDateDisplay(task.deadline)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/tasks/${task.id}`}
            id={`task-detail-btn-${task.id}`}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-50"
          >
            Detail
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => onDelete(task.id)}
            id={`task-delete-btn-${task.id}`}
            title="Hapus tugas"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

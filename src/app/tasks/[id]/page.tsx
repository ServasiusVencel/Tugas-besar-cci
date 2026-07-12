"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Task } from "@/src/types/task";
import { getTasksFromStorage } from "@/src/utils/storage";
import Link from "next/link";
import { 
  ArrowLeft, 
  Calendar, 
  Tag, 
  Clock, 
  BookOpen, 
  FileText,
  AlertCircle
} from "lucide-react";

export default function TaskDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [task, setTask] = useState<Task | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedTasks = getTasksFromStorage();
    const foundTask = storedTasks.find((t) => t.id === id);
    if (foundTask) {
      setTask(foundTask);
    }
    setIsLoaded(true);
  }, [id]);

  const formatDateDisplay = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const formatDateTimeDisplay = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  const getPriorityBadgeStyles = (priority: Task["priority"]) => {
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

  if (!isLoaded) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-600">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
          Task Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Tugas dengan ID ini tidak dapat ditemukan. Mungkin telah dihapus.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            id="back-to-dashboard-btn-notfound"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/10 transition-colors hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/"
          id="back-to-dashboard-btn"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${getPriorityBadgeStyles(task.priority)}`}>
              {task.priority} Priority
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
              <BookOpen className="h-3.5 w-3.5" />
              {task.course}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            {task.title}
          </h1>

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-slate-100 bg-slate-50/50 p-4 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-400">Deadline</span>
                <span className="text-sm font-bold text-slate-800">
                  {formatDateDisplay(task.deadline)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-400">Tanggal Dibuat</span>
                <span className="text-sm font-medium text-slate-700">
                  {formatDateTimeDisplay(task.createdAt)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <FileText className="h-4.5 w-4.5 text-blue-600" />
              Deskripsi Tugas
            </h2>
            <div className="rounded-lg border border-slate-100 bg-slate-50/30 p-4">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                {task.description || "Tidak ada deskripsi lengkap untuk tugas ini."}
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

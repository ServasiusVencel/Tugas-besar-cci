import React, { useState } from "react";
import { PlusCircle, AlertCircle } from "lucide-react";
import { Task } from "@/src/types/task";

interface TaskFormProps {
  onAddTask: (taskData: {
    title: string;
    course: string;
    description: string;
    deadline: string;
    priority: Task["priority"];
  }) => void;
}

export default function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("Medium");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Judul tugas tidak boleh kosong.");
      return;
    }
    if (!course.trim()) {
      setError("Mata kuliah tidak boleh kosong.");
      return;
    }
    if (!deadline) {
      setError("Deadline tugas harus ditentukan.");
      return;
    }
    if (!priority) {
      setError("Prioritas tugas harus dipilih.");
      return;
    }

    setError(null);

    onAddTask({
      title: title.trim(),
      course: course.trim(),
      description: description.trim(),
      deadline,
      priority,
    });

    setTitle("");
    setCourse("");
    setDescription("");
    setDeadline("");
    setPriority("Medium");
  };

  return (
    <form
      onSubmit={handleSubmit}
      id="task-form"
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-slate-950 flex items-center gap-2">
        <PlusCircle className="h-5 w-5 text-blue-600" />
        Tambah Tugas Baru
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Catat tugas atau kuis baru agar Anda tetap teratur.
      </p>

      {error && (
        <div 
          id="form-error-alert"
          className="mt-4 flex items-center gap-2 rounded-lg bg-rose-50 p-3 text-sm text-rose-700 border border-rose-200"
        >
          <AlertCircle className="h-4.5 w-4.5 shrink-0" />
          <span className="font-medium">{error}</span>
        </div>
      )}

      <div className="mt-5 space-y-4">
        <div>
          <label 
            htmlFor="form-title" 
            className="block text-sm font-semibold text-slate-700"
          >
            Judul Tugas / Kuis <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            id="form-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Praktikum 6.30"
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 outline-hidden transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
          />
        </div>

        <div>
          <label 
            htmlFor="form-course" 
            className="block text-sm font-semibold text-slate-700"
          >
            Mata Kuliah <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            id="form-course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            placeholder="Contoh: DPBO"
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 outline-hidden transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label 
              htmlFor="form-deadline" 
              className="block text-sm font-semibold text-slate-700"
            >
              Deadline <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              id="form-deadline"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 outline-hidden transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
            />
          </div>

          <div>
            <label 
              htmlFor="form-priority" 
              className="block text-sm font-semibold text-slate-700"
            >
              Prioritas <span className="text-rose-500">*</span>
            </label>
            <select
              id="form-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Task["priority"])}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 outline-hidden transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div>
          <label 
            htmlFor="form-description" 
            className="block text-sm font-semibold text-slate-700"
          >
            Deskripsi Tugas
          </label>
          <textarea
            id="form-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tulis instruksi pengerjaan atau catatan lainnya di sini..."
            rows={3}
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 outline-hidden transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10 resize-y"
          />
        </div>

        <button
          type="submit"
          id="form-submit-btn"
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/10 transition-all hover:bg-blue-700 hover:shadow-blue-500/20 active:scale-[0.98]"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          Add Task
        </button>
      </div>
    </form>
  );
}

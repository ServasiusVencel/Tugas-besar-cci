"use client";

import { useState, useEffect } from "react";
import { Task } from "@/src/types/task";
import { getTasksFromStorage, saveTasksToStorage } from "@/src/utils/storage";
import TaskForm from "@/src/components/TaskForm";
import TaskCard from "@/src/components/TaskCard";
import { 
  ClipboardList, 
  AlertTriangle, 
  CalendarDays, 
  Sparkles,
  Inbox
} from "lucide-react";

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const getLocalDateString = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const todayStr = getLocalDateString(new Date());

  useEffect(() => {
    const data = getTasksFromStorage();
    if (data && data.length > 0) {
      setTasks(data);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveTasksToStorage(tasks);
    }
  }, [tasks, isLoaded]);

  const handleAddTask = (taskData: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...taskData,
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const totalTasks = tasks.length;
  const todayDeadlines = tasks.filter((t) => t.deadline === todayStr).length;
  const upcomingTasks = tasks.filter((t) => t.deadline > todayStr).length;

  return (
    <div className="space-y-8 animate-fade-in">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white shadow-md sm:p-8">
        <div className="relative z-10 max-w-xl">
          
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Student Task & Quiz Reminder
          </h1>
        
        </div>
        <div className="absolute right-[-4%] bottom-[-20%] hidden opacity-10 md:block">
          <ClipboardList className="h-64 w-64" />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div 
          id="stat-total-tasks"
          className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <ClipboardList className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Tasks</p>
            <h3 className="text-2xl font-bold text-slate-900">{totalTasks}</h3>
          </div>
        </div>

        <div 
          id="stat-today-deadline"
          className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Today's Deadline</p>
            <h3 className="text-2xl font-bold text-slate-900">{todayDeadlines}</h3>
          </div>
        </div>
        
        <div 
          id="stat-upcoming-tasks"
          className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <CalendarDays className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Upcoming Tasks</p>
            <h3 className="text-2xl font-bold text-slate-900">{upcomingTasks}</h3>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="sticky top-20">
            <TaskForm onAddTask={handleAddTask} />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
              Daftar Tugas & Kuis
            </h2>
            <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
              {tasks.length} item
            </span>
          </div>

          {!isLoaded ? (
            <div className="flex h-40 items-center justify-center rounded-xl border border-slate-200 bg-white">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
            </div>
          ) : tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                <Inbox className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-950">
                Tidak ada tugas
              </h3>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Semua tugas dan kuis Anda sudah selesai atau belum ditambahkan.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

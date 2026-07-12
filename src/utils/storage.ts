import { Task } from "@/src/types/task";

const STORAGE_KEY = "student_task_quiz_reminder_tasks";

// Safe wrapper to get tasks from localStorage
export const getTasksFromStorage = (): Task[] => {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to read from localStorage:", error);
    return [];
  }
};

// Safe wrapper to save tasks to localStorage
export const saveTasksToStorage = (tasks: Task[]): void => {
  if (typeof window === "undefined") {
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Failed to save to localStorage:", error);
  }
};

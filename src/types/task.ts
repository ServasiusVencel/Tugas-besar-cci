// TypeScript type definition for Task objects
export interface Task {
  id: string;
  title: string;
  course: string;
  description: string;
  deadline: string; // ISO date string format (YYYY-MM-DD)
  priority: "High" | "Medium" | "Low";
  createdAt: string; // ISO date string format
}

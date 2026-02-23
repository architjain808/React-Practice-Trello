import { api } from "./api";

export interface Task {
  id: string;
  projectId: string;
  title: string;
  statusId: string;
  assignee: string;
}

export const taskApi = {
  getTasks: async (projectId: string) => {
    const response = await api.get<Task[]>(`/tasks?projectId=${projectId}`);
    return response.data;
  },
  createTask: async (
    task: Omit<Task, "id" | "projectId"> & { projectId: string },
  ) => {
    const response = await api.post<Task>("/tasks", task);
    return response.data;
  },
  updateTask: async (id: string, updates: Partial<Task>) => {
    const response = await api.patch<Task>(`/tasks/${id}`, updates);
    return response.data;
  },
  deleteTask: async (id: string) => {
    await api.delete(`/tasks/${id}`);
  },
};

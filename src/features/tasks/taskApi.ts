import { api } from "../../services/api";

export const getTasksByProject = (projectId: string) =>
  api.get(`/tasks?projectId=${projectId}`);

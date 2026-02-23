import { api } from "../../services/api";

export interface Project {
  id: string;
  name: string;
  description: string;
  userId: string;
}

export const getProjects = () => api.get<Project[]>("/projects");
export const getProjectById = (id: string) =>
  api.get<Project>(`/projects/${id}`);
export const createProject = (project: Omit<Project, "id">) =>
  api.post<Project>("/projects", project);
export const updateProject = (id: string, project: Partial<Project>) =>
  api.patch<Project>(`/projects/${id}`, project);
export const deleteProject = (id: string) => api.delete(`/projects/${id}`);

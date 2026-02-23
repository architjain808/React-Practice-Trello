import { api } from "./api";

export interface Status {
  id: string;
  name: string;
  order: number;
}

export const statusApi = {
  getStatuses: async () => {
    const response = await api.get<Status[]>("/statuses");
    return response.data.sort((a, b) => a.order - b.order);
  },
};

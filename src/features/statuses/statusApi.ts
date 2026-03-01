import { api } from "../../services/api";
import type { Status } from "./types";

export const statusApi = {
  getStatuses: async () => {
    const response = await api.get<Status[]>("/statuses");
    return response.data.sort((a, b) => a.order - b.order);
  },
};

import { api } from "../../services/api";

export const getStatuses = () => api.get("/statuses");

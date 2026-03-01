import { Routes, Route } from "react-router-dom";
import Layout from "../layouts/Layout";
import ProtectedRoute from "../guards/ProtectedRoute";
import LoginPage from "../features/auth/LoginPage";
import DashboardPage from "../features/dashboard/DashboardPage";
import AdminPage from "../features/admin/AdminPage";
import ProjectListPage from "../features/projects/ProjectListPage";
import ProjectDetailPage from "../features/projects/ProjectDetailPage";
import ProjectFormPage from "../features/projects/ProjectFormPage";
import TasksBoardPage from "../features/tasks/TasksBoardPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="app">
            <Route path="projects">
              <Route index element={<ProjectListPage />} />
              <Route path="new" element={<ProjectFormPage />} />
              <Route path=":projectId" element={<ProjectDetailPage />} />
              <Route path=":projectId/edit" element={<ProjectFormPage />} />
              <Route path=":projectId/tasks" element={<TasksBoardPage />} />
            </Route>
          </Route>

          <Route path="admin" element={<AdminPage />} />
        </Route>
      </Route>

      <Route path="*" element={<DashboardPage />} />
    </Routes>
  );
};

export default AppRoutes;

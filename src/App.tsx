import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./common/Layout";
import ProtectedRoute from "./common/ProtectedRoute";
import Login from "./pages/login/login";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import ProjectList from "./pages/projects/ProjectList";
import ProjectDetail from "./pages/projects/ProjectDetail";
import ProjectForm from "./pages/projects/ProjectForm";
import TasksBoard from "./pages/tasks/TasksBoard";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="app">
              <Route path="projects">
                <Route index element={<ProjectList />} />
                <Route path="new" element={<ProjectForm />} />
                <Route path=":projectId" element={<ProjectDetail />} />
                <Route path=":projectId/edit" element={<ProjectForm />} />
                <Route path=":projectId/tasks" element={<TasksBoard />} />
              </Route>
            </Route>

            <Route path="admin" element={<Admin />} />
          </Route>
        </Route>

        <Route path="*" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

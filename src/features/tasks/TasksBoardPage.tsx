import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { taskApi } from "./taskApi";
import type { Task } from "./types";
import { statusApi } from "../statuses/statusApi";
import TaskColumn from "./components/TaskColumn";
import TaskModal from "./components/TaskModal";

const TasksBoardPage = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState("");
  const [newTaskStatusId, setNewTaskStatusId] = useState("");

  const { data: statuses = [], isLoading: statusesLoading } = useQuery({
    queryKey: ["statuses"],
    queryFn: statusApi.getStatuses,
  });

  const { data: tasks = [], isLoading: tasksLoading } = useQuery({
    queryKey: ["tasks", projectId],
    queryFn: () => taskApi.getTasks(projectId!),
    enabled: !!projectId,
  });

  const createTaskMutation = useMutation({
    mutationFn: taskApi.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
      closeModal();
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Task> }) =>
      taskApi.updateTask(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
      closeModal();
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: taskApi.deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
    },
  });

  const handleCreateOrUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId) return;

    if (editingTask) {
      updateTaskMutation.mutate({
        id: editingTask.id,
        updates: {
          title: newTaskTitle,
          assignee: newTaskAssignee,
          statusId: newTaskStatusId,
        },
      });
    } else {
      createTaskMutation.mutate({
        projectId,
        title: newTaskTitle,
        assignee: newTaskAssignee,
        statusId: newTaskStatusId || statuses[0].id,
      });
    }
  };

  const openModal = (task?: Task) => {
    if (task) {
      setEditingTask(task);
      setNewTaskTitle(task.title);
      setNewTaskAssignee(task.assignee);
      setNewTaskStatusId(task.statusId);
    } else {
      setEditingTask(null);
      setNewTaskTitle("");
      setNewTaskAssignee("");
      setNewTaskStatusId(statuses[0].id);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
    setNewTaskTitle("");
    setNewTaskAssignee("");
    setNewTaskStatusId("");
  };

  const moveTask = (task: Task, newStatusId: string) => {
    updateTaskMutation.mutate({
      id: task.id,
      updates: { statusId: newStatusId },
    });
  };

  if (statusesLoading || tasksLoading) return <div>Loading board...</div>;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || task.statusId === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ padding: "1rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        <button onClick={() => navigate(`/app/projects/${projectId}`)}>
          Back to Project
        </button>
        <h2>Tasks Board</h2>
        <button onClick={() => openModal()}>Add Task</button>
      </div>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "0.5rem", flex: 1 }}
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ padding: "0.5rem" }}
        >
          <option value="all">All Statuses</option>
          {statuses.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          overflowX: "auto",
          paddingBottom: "1rem",
        }}
      >
        {statuses.map((status) => (
          <TaskColumn
            key={status.id}
            status={status}
            tasks={filteredTasks}
            statuses={statuses}
            onEdit={openModal}
            onDelete={(taskId) => deleteTaskMutation.mutate(taskId)}
            onMove={moveTask}
          />
        ))}
      </div>

      {isModalOpen && (
        <TaskModal
          editingTask={editingTask}
          statuses={statuses}
          onSubmit={handleCreateOrUpdate}
          onClose={closeModal}
          title={newTaskTitle}
          setTitle={setNewTaskTitle}
          assignee={newTaskAssignee}
          setAssignee={setNewTaskAssignee}
          statusId={newTaskStatusId}
          setStatusId={setNewTaskStatusId}
        />
      )}
    </div>
  );
};

export default TasksBoardPage;

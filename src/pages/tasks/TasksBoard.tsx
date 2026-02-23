import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { taskApi } from "../../services/taskApi";
import type { Task } from "../../services/taskApi";
import { statusApi } from "../../services/statusApi";

const TasksBoard = () => {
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
    updateTaskMutation.mutate({ id: task.id, updates: { statusId: newStatusId } });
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
          <div
            key={status.id}
            style={{
              backgroundColor: "#f4f4f4",
              borderRadius: "4px",
              minWidth: "250px",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            <h3
              style={{
                borderBottom: "1px solid #ccc",
                paddingBottom: "0.5rem",
              }}
            >
              {status.name}
            </h3>
            {filteredTasks
              .filter((task) => task.statusId === status.id)
              .map((task) => (
                <div
                  key={task.id}
                  style={{
                    backgroundColor: "white",
                    padding: "0.5rem",
                    borderRadius: "4px",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                  }}
                >
                  <p style={{ fontWeight: "bold", margin: "0 0 0.25rem 0" }}>
                    {task.title}
                  </p>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "#666",
                      margin: "0 0 0.5rem 0",
                    }}
                  >
                    Assignee: {task.assignee}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      gap: "0.25rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      style={{ fontSize: "0.7rem" }}
                      onClick={() => openModal(task)}
                    >
                      Edit
                    </button>
                    <button
                      style={{ fontSize: "0.7rem", color: "red" }}
                      onClick={() => {
                        if (window.confirm("Delete this task?"))
                          deleteTaskMutation.mutate(task.id);
                      }}
                    >
                      Delete
                    </button>
                    <select
                      style={{ fontSize: "0.7rem" }}
                      value={task.statusId}
                      onChange={(e) => moveTask(task, e.target.value)}
                    >
                      {statuses.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "2rem",
              borderRadius: "8px",
              width: "400px",
            }}
          >
            <h3>{editingTask ? "Edit Task" : "Add Task"}</h3>
            <form
              onSubmit={handleCreateOrUpdate}
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <input
                type="text"
                placeholder="Task Title"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                required
                style={{ padding: "0.5rem" }}
              />
              <input
                type="text"
                placeholder="Assignee"
                value={newTaskAssignee}
                onChange={(e) => setNewTaskAssignee(e.target.value)}
                required
                style={{ padding: "0.5rem" }}
              />
              <select
                value={newTaskStatusId}
                onChange={(e) => setNewTaskStatusId(e.target.value)}
                required
                style={{ padding: "0.5rem" }}
              >
                {statuses.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "0.5rem",
                }}
              >
                <button type="button" onClick={closeModal}>
                  Cancel
                </button>
                <button
                  type="submit"
                 
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksBoard;

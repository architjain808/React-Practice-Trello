import React from "react";
import type { Task } from "../types";
import type { Status } from "../../statuses/types";

interface TaskModalProps {
  editingTask: Task | null;
  statuses: Status[];
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
  title: string;
  setTitle: (value: string) => void;
  assignee: string;
  setAssignee: (value: string) => void;
  statusId: string;
  setStatusId: (value: string) => void;
}

const TaskModal = ({
  editingTask,
  statuses,
  onSubmit,
  onClose,
  title,
  setTitle,
  assignee,
  setAssignee,
  statusId,
  setStatusId,
}: TaskModalProps) => {
  return (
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
          onSubmit={onSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ padding: "0.5rem" }}
          />
          <input
            type="text"
            placeholder="Assignee"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            required
            style={{ padding: "0.5rem" }}
          />
          <select
            value={statusId}
            onChange={(e) => setStatusId(e.target.value)}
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
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;

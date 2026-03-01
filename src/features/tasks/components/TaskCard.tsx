import type { Task } from "../types";
import type { Status } from "../../statuses/types";

interface TaskCardProps {
  task: Task;
  statuses: Status[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onMove: (task: Task, newStatusId: string) => void;
}

const TaskCard = ({
  task,
  statuses,
  onEdit,
  onDelete,
  onMove,
}: TaskCardProps) => {
  return (
    <div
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
        <button style={{ fontSize: "0.7rem" }} onClick={() => onEdit(task)}>
          Edit
        </button>
        <button
          style={{ fontSize: "0.7rem", color: "red" }}
          onClick={() => {
            if (window.confirm("Delete this task?")) onDelete(task.id);
          }}
        >
          Delete
        </button>
        <select
          style={{ fontSize: "0.7rem" }}
          value={task.statusId}
          onChange={(e) => onMove(task, e.target.value)}
        >
          {statuses.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default TaskCard;

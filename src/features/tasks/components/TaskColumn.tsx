import type { Task } from "../types";
import type { Status } from "../../statuses/types";
import TaskCard from "./TaskCard";

interface TaskColumnProps {
  status: Status;
  tasks: Task[];
  statuses: Status[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onMove: (task: Task, newStatusId: string) => void;
}

const TaskColumn = ({
  status,
  tasks,
  statuses,
  onEdit,
  onDelete,
  onMove,
}: TaskColumnProps) => {
  return (
    <div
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
      {tasks
        .filter((task) => task.statusId === status.id)
        .map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            statuses={statuses}
            onEdit={onEdit}
            onDelete={onDelete}
            onMove={onMove}
          />
        ))}
    </div>
  );
};

export default TaskColumn;

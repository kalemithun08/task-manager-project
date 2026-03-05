import type { Task, TaskStatus } from "../types/Task";

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
  onStatusChange?: (taskId: string, newStatus: TaskStatus) => void;
}

// Individual task card component with drag functionality
export default function TaskCard({
  task,
  onDelete,
  onEdit,
  onDragStart,
}: TaskCardProps) {
  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => onDragStart(e, task)}
    >
      <div className="task-header">
        <h3>{task.title}</h3>
        <div className="task-actions">
          <button
            onClick={() => onEdit(task)}
            className="btn-edit"
            aria-label="Edit task"
          >
            Edit Task
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="btn-delete"
            aria-label="Delete task"
          >
            Delete
          </button>
        </div>
      </div>
      <p className="task-description">{task.description}</p>
      <span className="task-date">
        {new Date(task.createdAt).toLocaleDateString()}
      </span>
    </div>
  );
}

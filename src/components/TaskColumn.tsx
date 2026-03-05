import type { Task, TaskStatus } from "../types/Task";
import TaskCard from "./TaskCard";

interface TaskColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
  onDrop: (e: React.DragEvent, status: TaskStatus) => void;
  onDragOver: (e: React.DragEvent) => void;
  onStatusChange?: (taskId: string, newStatus: TaskStatus) => void;
}

// Kanban column component that holds tasks of a specific status
export default function TaskColumn({
  title,
  status,
  tasks,
  onDelete,
  onEdit,
  onDragStart,
  onDrop,
  onDragOver,
  onStatusChange,
}: TaskColumnProps) {
  return (
    <div
      className="task-column"
      onDrop={(e) => onDrop(e, status)}
      onDragOver={onDragOver}
    >
      <div className="column-header">
        <h2>{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>
      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty-state">No tasks</div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onEdit={onEdit}
              onDragStart={onDragStart}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
}

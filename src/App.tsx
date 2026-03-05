import { useState } from "react";
import "./App.css";
import type { Task, TaskStatus } from "./types/Task";
import TaskColumn from "./components/TaskColumn";
import TaskModal from "./components/TaskModal";
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
} from "./data/mockData";

function App() {
  const [, setRefreshCounter] = useState(0);
  const triggerRerender = () =>
    setRefreshCounter((prevCounter) => prevCounter + 1);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [currentEditingTask, setCurrentEditingTask] = useState<Task | null>(
    null,
  );
  const [currentlyDraggedTask, setCurrentlyDraggedTask] = useState<Task | null>(
    null,
  );

  // Get current tasks from data store
  const allTasks = getTasks();

  // Create or update task
  const handleSaveTask = (taskData: Omit<Task, "id" | "createdAt">) => {
    if (currentEditingTask) {
      // Update existing task
      updateTask(currentEditingTask.id, taskData);
      setCurrentEditingTask(null);
    } else {
      const newTask: Task = {
        ...taskData,
        id: Date.now().toString(),
        createdAt: Date.now(),
      };
      addTask(newTask);
    }
    triggerRerender();
  };

  // Delete task by ID
  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId);
    triggerRerender();
  };

  // Open modal to edit task
  const handleEditTask = (taskToEdit: Task) => {
    setCurrentEditingTask(taskToEdit);
    setIsTaskModalOpen(true);
  };

  // Update task status
  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    updateTaskStatus(taskId, newStatus);
    triggerRerender();
  };

  // Drag and drop handlers
  const handleDragStart = (_dragEvent: React.DragEvent, draggedTask: Task) => {
    setCurrentlyDraggedTask(draggedTask);
  };

  const handleDragOver = (dragEvent: React.DragEvent) => {
    dragEvent.preventDefault();
  };

  const handleDrop = (_dropEvent: React.DragEvent, newStatus: TaskStatus) => {
    if (currentlyDraggedTask) {
      updateTaskStatus(currentlyDraggedTask.id, newStatus);
      setCurrentlyDraggedTask(null);
      triggerRerender();
    }
  };

  // Filter tasks by status
  const todoTasks = allTasks.filter((task) => task.status === "todo");
  const inProgressTasks = allTasks.filter(
    (task) => task.status === "inProgress",
  );
  const completedTasks = allTasks.filter((task) => task.status === "completed");

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <button
          className="btn-add"
          onClick={() => {
            setCurrentEditingTask(null);
            setIsTaskModalOpen(true);
          }}
        >
          + Add Task
        </button>
      </header>

      <div className="kanban-board">
        <TaskColumn
          title="To Do"
          status="todo"
          tasks={todoTasks}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onStatusChange={handleStatusChange}
        />
        <TaskColumn
          title="In Progress"
          status="inProgress"
          tasks={inProgressTasks}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onStatusChange={handleStatusChange}
        />
        <TaskColumn
          title="Completed"
          status="completed"
          tasks={completedTasks}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onStatusChange={handleStatusChange}
        />
      </div>

      <TaskModal
        key={currentEditingTask?.id || 'new'}
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setCurrentEditingTask(null);
        }}
        onSave={handleSaveTask}
        editTask={currentEditingTask}
      />
    </div>
  );
}

export default App;

# Task Manager

A modern Kanban-style task management application built with React, TypeScript, and Vite.

## Features

- **Kanban Board**: Organize tasks across three columns (To Do, In Progress, Completed)
- **Drag & Drop**: Move tasks between columns by dragging
- **CRUD Operations**: Create, read, update, and delete tasks
- **Task Details**: Add title and description to each task
- **Responsive Design**: Works seamlessly on different screen sizes

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Task-Manager
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Available Scripts

- `npm run dev` - Start development server on port 3000
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## How the Application Works

### Application Structure

```
src/
├── components/
│   ├── TaskCard.tsx      # Individual task card component
│   ├── TaskColumn.tsx    # Column container for tasks
│   └── TaskModal.tsx     # Modal for creating/editing tasks
├── data/
│   └── mockData.ts       # In-memory data store
├── types/
│   └── Task.ts           # TypeScript interfaces
├── App.tsx               # Main application component
└── main.tsx              # Application entry point
```

### Core Functionality

**1. Task Management**
- Click "+ Add Task" to create a new task
- Fill in the title and description in the modal
- Tasks are automatically assigned to the "To Do" column

**2. Editing Tasks**
- Click the edit icon on any task card
- Modify the task details in the modal
- Save changes to update the task

**3. Moving Tasks**
- **Drag & Drop**: Click and drag a task card to another column
- **Status Dropdown**: Use the dropdown menu on each task to change its status

**4. Deleting Tasks**
- Click the delete icon on any task card
- The task will be removed from the board

### Data Storage

The application uses an in-memory data store (`mockData.ts`) that persists data during the session. Data is reset when the page is refreshed. To implement persistent storage, you can integrate:
- Local Storage
- Backend API (REST/GraphQL)
- Database (MongoDB, PostgreSQL, etc.)

### Task Status Flow

```
To Do → In Progress → Completed
```

Tasks can be moved between any status at any time using drag & drop or the status dropdown.

## Project Configuration

- **Port**: Development server runs on port 3000 (configured in `vite.config.ts`)
- **TypeScript**: Strict type checking enabled
- **ESLint**: Code quality and consistency rules configured

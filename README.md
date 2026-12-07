<<<<<<< HEAD
# TaskFlow — Personal Task Management System

A simple full-stack task tracker built with React, Bootstrap 5, and Node.js/Express. Task data is persisted in `server/data/tasks.json`.

## Features
- Create, read, update, and delete tasks (CRUD)
- Change task status: Pending, In Progress, Completed
- Set priority and due date
- Search tasks and filter by status
- Dashboard statistics
- Responsive layout for desktop and mobile

## Requirements
- Node.js 18 or newer
- npm

## Run locally

From the project root:

```bash
npm install
npm run install:all
npm run dev
```

Then open **http://localhost:5173**.

The API runs at **http://localhost:5000**.

### Run separately (optional)

Terminal 1:
```bash
cd server
npm install
npm run dev
```

Terminal 2:
```bash
cd client
npm install
npm run dev
```

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| PATCH | `/api/tasks/:id/status` | Update task status |
| DELETE | `/api/tasks/:id` | Delete task |

## Project structure
```text
taskflow/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   └── package.json
├── server/
│   ├── data/tasks.json
│   ├── index.js
│   └── package.json
=======
# 🚀 TaskFlow — Personal Task Management System

A full-stack task management application built with **React, Bootstrap, Node.js, and Express.js**. TaskFlow helps users organize daily activities, manage priorities, track progress, and stay productive through a clean and intuitive dashboard.

## ✨ Features

- **Task Management (CRUD)** — Create, read, update, and delete tasks.
- **Task Status** — Organize tasks into Pending, In Progress, and Completed.
- **Priority Management** — Set task priorities: Low, Medium, and High.
- **Search & Filter** — Find tasks and filter them by status.
- **Dashboard Analytics** — View task statistics and completion progress.
- **REST API** — Communicate between frontend and backend using HTTP requests.
- **Persistent Storage** — Store task data using JSON file storage.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend UI |
| JavaScript | Application logic |
| Bootstrap | Responsive UI styling |
| Node.js | Backend runtime |
| Express.js | REST API |
| JSON | Data persistence |
| Vite | Frontend development server |

## 🏗️ Project Architecture

```text
TaskFlow/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   └── style.css
│   └── package.json
│
├── server/
│   ├── data/
│   │   └── tasks.json
│   ├── index.js
│   └── package.json
│
>>>>>>> cc2b79b039b2a7be7713c2d995510ca9fd6e12e5
├── package.json
└── README.md
```

<<<<<<< HEAD
## Notes
This starter project stores data in a JSON file for easy local development. For multi-user or production deployment, replace the JSON storage with a database such as PostgreSQL or MongoDB, and add authentication and input validation/rate limiting.
=======
## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/taskflow.git
```

### 2. Navigate to the Project Directory

```bash
cd taskflow
```

### 3. Install Dependencies

```bash
npm install
npm run install:all
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000/api/tasks |

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 🎯 Project Goals

TaskFlow was developed as a practical full-stack development project to explore:

- Component-based frontend development with React.
- Responsive interface design with Bootstrap.
- Backend development using Node.js and Express.js.
- RESTful API implementation.
- Frontend and backend integration.
- Basic data persistence.

## 🗺️ Future Improvements

- [ ] User authentication and authorization.
- [ ] Database integration (Post
>>>>>>> cc2b79b039b2a7be7713c2d995510ca9fd6e12e5

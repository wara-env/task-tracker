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
├── package.json
└── README.md
```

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

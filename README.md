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
├── package.json
└── README.md
```

## Notes
This starter project stores data in a JSON file for easy local development. For multi-user or production deployment, replace the JSON storage with a database such as PostgreSQL or MongoDB, and add authentication and input validation/rate limiting.

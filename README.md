# ⚡ TaskFlow — Full-Stack Task Manager

A complete full-stack web application built with **React + Node.js + Express + MongoDB**.

<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/73cd56f1-6888-4b07-b036-5978e4ea3d6e" />

---

## 📁 Project Structure

```
taskflow/
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── db.js               # MongoDB connection (Mongoose)
│   ├── controllers/
│   │   └── taskController.js   # Business logic for all CRUD operations
│   ├── middleware/
│   │   ├── validators.js       # express-validator rules for create/update
│   │   └── errorHandler.js     # Global error handler + 404 catcher
│   ├── models/
│   │   └── Task.js             # Mongoose schema + model
│   ├── routes/
│   │   └── taskRoutes.js       # Route definitions (wires validators + controllers)
│   ├── .env.example            # Template for environment variables
│   ├── package.json
│   └── server.js               # Entry point: Express app setup + startup
│
└── frontend/                   # React SPA
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── TaskForm.jsx     # Create/Edit form (controlled inputs)
        │   ├── TaskItem.jsx     # Single task row with actions
        │   ├── TaskList.jsx     # List + filter tabs + empty/loading states
        │   └── Toast.jsx        # Error/success notification banner
        ├── hooks/
        │   └── useTasks.js      # Custom hook: all task state + API calls
        ├── services/
        │   └── api.js           # Axios instance + taskAPI methods
        ├── App.jsx              # Root component, layout, edit state
        ├── App.css              # Full design system (mobile-first)
        └── index.js             # ReactDOM.render entry point
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ — [Download](https://nodejs.org)
- **MongoDB** — Choose one:
  - Local: [Install MongoDB Community](https://www.mongodb.com/try/download/community)
  - Cloud: [Create a free MongoDB Atlas cluster](https://www.mongodb.com/cloud/atlas)

---

### Step 1 — Clone / Navigate to project

```bash
cd taskflow
```

---

### Step 2 — Set up the Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Copy the environment template
cp .env.example .env

# Open .env and set your MongoDB URI:
# For local MongoDB:
#   MONGODB_URI=mongodb://localhost:27017/taskflow
# For MongoDB Atlas:
#   MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxx.mongodb.net/taskflow
```

**Start the backend server:**
```bash
# Development (auto-restarts on changes)
npm run dev

# OR production
npm start
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 TaskFlow Backend running on http://localhost:5000
```

---

### Step 3 — Set up the Frontend

Open a **new terminal**, then:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The app will open at **http://localhost:3000** automatically.

---

## 🔌 API Reference

Base URL: `http://localhost:5000`

### Endpoints

| Method | Endpoint        | Description              |
|--------|----------------|--------------------------|
| GET    | `/health`       | Server health check      |
| GET    | `/items`        | Get all tasks            |
| GET    | `/items?completed=true` | Filter by status |
| GET    | `/items?priority=high`  | Filter by priority |
| GET    | `/items/:id`    | Get single task          |
| POST   | `/items`        | Create new task          |
| PATCH  | `/items/:id`    | Update task (partial)    |
| DELETE | `/items/:id`    | Delete task              |

### POST /items — Request Body

```json
{
  "title": "Buy groceries",         // required, max 200 chars
  "description": "Milk, eggs...",   // optional, max 1000 chars
  "priority": "medium",             // optional: "low" | "medium" | "high"
  "dueDate": "2024-12-31"           // optional: ISO 8601 date
}
```

### PATCH /items/:id — Request Body

All fields optional (only send what you want to change):

```json
{
  "title": "Updated title",
  "completed": true,
  "priority": "high"
}
```

### Response Format

All responses follow this shape:

```json
{
  "success": true,
  "data": { ... },       // task object or array
  "message": "...",      // human-readable message
  "count": 5             // only on GET /items
}
```

---

## 🏗️ Architecture Deep-Dive

### Backend — How it Works

#### MongoDB Connection (`config/db.js`)
- `connectDB()` is called once at startup in `server.js`
- Uses Mongoose's `connect()` with the URI from `.env`
- If connection fails, the process exits with code 1 (fail fast)
- Listens for post-connection errors and logs them

#### Data Model (`models/Task.js`)
- Mongoose schema defines field types, validation, and defaults
- `timestamps: true` auto-adds `createdAt` / `updatedAt`
- `toJSON.transform` renames `_id → id` and removes `__v` from responses
- Indexes on `completed` and `createdAt` for query performance

#### Validation Flow
```
Request → Route → express-validator middleware → Controller → Mongoose
```
1. **Route layer** (`routes/taskRoutes.js`) attaches validation arrays from `middleware/validators.js`
2. **Validators** (`middleware/validators.js`) define field rules using `express-validator`
3. **Controller** calls `validationResult(req)` — if errors exist, returns 400 immediately
4. **Mongoose** performs schema-level validation as a second safety net

#### Error Handling (`middleware/errorHandler.js`)
- `notFound` middleware catches any unmatched route and creates a 404 error
- `errorHandler` is the last middleware — receives errors from `next(err)` or thrown errors
- Normalizes CastError, ValidationError, and duplicate key errors into friendly messages
- Stack traces only included in `development` mode

#### Route → Controller Mapping
```
GET    /items        → getAllTasks()     → Task.find()
GET    /items/:id    → getTaskById()    → Task.findById()
POST   /items        → createTask()     → Task.create()
PATCH  /items/:id    → updateTask()     → Task.findByIdAndUpdate()
DELETE /items/:id    → deleteTask()     → Task.findByIdAndDelete()
```

---

### Frontend — How it Works

#### State Management (`hooks/useTasks.js`)
- Single custom hook owns **all** task state: `tasks`, `loading`, `error`, `filter`
- `useCallback` + `useEffect` auto-fetch tasks whenever the filter changes
- Each mutation (create/update/delete) does **optimistic updates** — the UI updates immediately without waiting for a refetch
- Errors auto-clear after 5 seconds

#### API Integration (`services/api.js`)
- Axios instance with `baseURL` configured
- Request interceptor: ready for auth token injection
- Response interceptor: normalizes all error messages into a single `Error.message` string
- `taskAPI` object maps clean method names to HTTP calls: `taskAPI.create()`, `taskAPI.update()`, etc.

#### Component Hierarchy
```
App.jsx  ← useTasks hook, editingTask state
 ├── Toast.jsx          (error display)
 ├── TaskForm.jsx       (create / edit form, controlled inputs)
 └── TaskList.jsx       (filter tabs, loading skeleton, empty state)
      └── TaskItem.jsx  (single task: checkbox, badges, edit/delete buttons)
```

#### Create vs Edit Mode
- `App.jsx` holds `editingTask` state (null = create mode, task object = edit mode)
- `setEditingTask(task)` in `TaskList → TaskItem` bubbles up to App
- `TaskForm` receives `editingTask` as prop and uses `useEffect` to pre-fill inputs
- On successful save, `editingTask` is reset to null

#### Connecting Frontend to Backend
- The `"proxy": "http://localhost:5000"` in `frontend/package.json` forwards all unknown requests during development
- This means Axios calls to `/items` automatically hit `http://localhost:5000/items`
- For production, set `REACT_APP_API_URL` environment variable to your backend's domain

---

## 🧪 Test the API with curl

```bash
# Health check
curl http://localhost:5000/health

# Get all tasks
curl http://localhost:5000/items

# Create a task
curl -X POST http://localhost:5000/items \
  -H "Content-Type: application/json" \
  -d '{"title":"My first task","priority":"high","dueDate":"2024-12-31"}'

# Update a task (replace ID)
curl -X PATCH http://localhost:5000/items/TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a task (replace ID)
curl -X DELETE http://localhost:5000/items/TASK_ID
```

---

## 🌐 Deploying to Production

### Backend (Railway / Render / Fly.io)
1. Push your code to GitHub
2. Connect the repo to your deployment platform
3. Set environment variables:
   - `MONGODB_URI` → your Atlas connection string
   - `PORT` → usually auto-set by the platform
   - `NODE_ENV=production`
   - `FRONTEND_URL` → your frontend's deployed URL

### Frontend (Vercel / Netlify)
1. Push to GitHub
2. Import the project in Vercel/Netlify, set root to `frontend/`
3. Set build command: `npm run build`, output: `build/`
4. Set env variable: `REACT_APP_API_URL=https://your-backend.railway.app`

---

## 📦 Dependencies

### Backend
| Package | Purpose |
|---------|---------|
| express | HTTP server and routing |
| mongoose | MongoDB ODM (schema, validation, queries) |
| cors | Enable cross-origin requests from the React frontend |
| dotenv | Load .env variables into process.env |
| express-validator | Request body validation middleware |
| nodemon (dev) | Auto-restart on file changes |

### Frontend
| Package | Purpose |
|---------|---------|
| react / react-dom | UI library |
| axios | HTTP client with interceptors |
| react-scripts | CRA build toolchain |

import { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Toast from './components/Toast';
import useTasks from './hooks/useTasks';
import './App.css';

// redeploy

function App() {
  const {
    tasks, loading, error, filter, setFilter,
    createTask, updateTask, toggleComplete, deleteTask,
  } = useTasks();

  const [editingTask, setEditingTask] = useState(null);

  const handleFormSubmit = async (formData) => {
    if (editingTask) {
      const success = await updateTask(editingTask.id, formData);
      if (success) setEditingTask(null);
      return success;
    }
    return createTask(formData);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this task? This cannot be undone.')) {
      deleteTask(id);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">TaskFlow</span>
          </div>
          <p className="header-subtitle">Stay organized. Get things done.</p>
        </div>
      </header>
      <main className="main">
        <div className="container">
          <Toast message={error} type="error" onClose={() => {}} />
          <TaskForm
            onSubmit={handleFormSubmit}
            editingTask={editingTask}
            onCancelEdit={() => setEditingTask(null)}
            loading={loading}
          />
          <TaskList
            tasks={tasks}
            loading={loading}
            filter={filter}
            onFilterChange={setFilter}
            onToggle={toggleComplete}
            onEdit={setEditingTask}
            onDelete={handleDelete}
          />
        </div>
      </main>
      <footer className="footer">
        <p>TaskFlow — Built with React + Node.js + MongoDB</p>
      </footer>
    </div>
  );
}

export default App;
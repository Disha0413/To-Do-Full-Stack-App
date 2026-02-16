import { useState, useEffect, useCallback } from 'react';
import { taskAPI } from '../services/api';

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  const clearError = useCallback(() => { setTimeout(() => setError(null), 5000); }, []);

  const fetchTasks = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const params = {};
      if (filter === 'active') params.completed = false;
      if (filter === 'completed') params.completed = true;
      const response = await taskAPI.getAll(params);
      setTasks(response.data.data);
    } catch (err) { setError(err.message); clearError(); }
    finally { setLoading(false); }
  }, [filter, clearError]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (taskData) => {
    setLoading(true); setError(null);
    try {
      const response = await taskAPI.create(taskData);
      setTasks((prev) => [response.data.data, ...prev]);
      return true;
    } catch (err) { setError(err.message); clearError(); return false; }
    finally { setLoading(false); }
  };

  const updateTask = async (id, updates) => {
    setError(null);
    try {
      const response = await taskAPI.update(id, updates);
      setTasks((prev) => prev.map((t) => (t.id === id ? response.data.data : t)));
      return true;
    } catch (err) { setError(err.message); clearError(); return false; }
  };

  const toggleComplete = async (id, currentStatus) => updateTask(id, { completed: !currentStatus });

  const deleteTask = async (id) => {
    setError(null);
    try {
      await taskAPI.delete(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      return true;
    } catch (err) { setError(err.message); clearError(); return false; }
  };

  return { tasks, loading, error, filter, setFilter, fetchTasks, createTask, updateTask, toggleComplete, deleteTask };
};
export default useTasks;
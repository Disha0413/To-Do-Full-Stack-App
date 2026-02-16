import { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, editingTask, onCancelEdit, loading }) => {
  const [formData, setFormData] = useState({ title: '', description: '', priority: 'medium', dueDate: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        priority: editingTask.priority || 'medium',
        dueDate: editingTask.dueDate ? new Date(editingTask.dueDate).toISOString().split('T')[0] : '',
      });
    } else {
      setFormData({ title: '', description: '', priority: 'medium', dueDate: '' });
      setErrors({});
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const success = await onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      dueDate: formData.dueDate || null,
    });
    if (success && !editingTask) {
      setFormData({ title: '', description: '', priority: 'medium', dueDate: '' });
    }
  };

  return (
    <div className="form-card">
      <h2 className="form-title">{editingTask ? '✏️ Edit Task' : '+ New Task'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label className="label">Title <span className="required">*</span></label>
          <input name="title" type="text" value={formData.title} onChange={handleChange}
            placeholder="What needs to be done?" className={`input ${errors.title ? 'input-error' : ''}`} disabled={loading} />
          {errors.title && <p className="error-text">{errors.title}</p>}
        </div>
        <div className="field">
          <label className="label">Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange}
            placeholder="Add some details... (optional)" rows={3} className="input textarea" disabled={loading} />
        </div>
        <div className="field-row">
          <div className="field">
            <label className="label">Priority</label>
            <select name="priority" value={formData.priority} onChange={handleChange} className="input select" disabled={loading}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="field">
            <label className="label">Due Date</label>
            <input name="dueDate" type="date" value={formData.dueDate} onChange={handleChange} className="input" disabled={loading} />
          </div>
        </div>
        <div className="form-actions">
          {editingTask && (
            <button type="button" onClick={onCancelEdit} className="btn btn-ghost" disabled={loading}>Cancel</button>
          )}
          <button type="submit" className={`btn ${editingTask ? 'btn-warning' : 'btn-primary'}`} disabled={loading}>
            {loading ? (editingTask ? 'Saving...' : 'Adding...') : (editingTask ? 'Save Changes' : 'Add Task')}
          </button>
        </div>
      </form>
    </div>
  );
};
export default TaskForm;
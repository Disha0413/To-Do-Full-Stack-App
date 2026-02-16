const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const PRIORITY_LABELS = { low: { label: 'Low', className: 'badge-low' }, medium: { label: 'Medium', className: 'badge-medium' }, high: { label: 'High', className: 'badge-high' } };

  const formatDueDate = (dateStr) => {
    if (!dateStr) return null;
    const due = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return { formatted: due.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), isOverdue: due < today && !task.completed };
  };

  const priority = PRIORITY_LABELS[task.priority] || PRIORITY_LABELS.medium;
  const dueInfo = formatDueDate(task.dueDate);

  return (
    <div className={`task-card ${task.completed ? 'task-completed' : ''}`}>
      <div className="task-left">
        <button className={`checkbox ${task.completed ? 'checkbox-checked' : ''}`} onClick={() => onToggle(task.id, task.completed)}>
          {task.completed && <svg viewBox="0 0 12 10" fill="none" className="checkmark"><path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </button>
        <div className="task-content">
          <p className={`task-title ${task.completed ? 'task-title-done' : ''}`}>{task.title}</p>
          {task.description && <p className="task-description">{task.description}</p>}
          <div className="task-meta">
            <span className={`badge ${priority.className}`}>{priority.label}</span>
            {dueInfo && <span className={`due-date ${dueInfo.isOverdue ? 'due-overdue' : ''}`}>📅 {dueInfo.formatted}{dueInfo.isOverdue && ' — Overdue'}</span>}
          </div>
        </div>
      </div>
      <div className="task-actions">
        <button className="btn-icon btn-icon-edit" onClick={() => onEdit(task)}>✏️</button>
        <button className="btn-icon btn-icon-delete" onClick={() => onDelete(task.id)}>🗑️</button>
      </div>
    </div>
  );
};
export default TaskItem;
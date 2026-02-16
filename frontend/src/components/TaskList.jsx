import TaskItem from './TaskItem';

const TaskList = ({ tasks, loading, filter, onFilterChange, onToggle, onEdit, onDelete }) => {
  const counts = tasks.reduce((acc, t) => { acc.all++; t.completed ? acc.completed++ : acc.active++; return acc; }, { all: 0, active: 0, completed: 0 });

  return (
    <div className="list-card">
      <div className="filter-tabs">
        {[{ value: 'all', label: 'All' }, { value: 'active', label: 'Active' }, { value: 'completed', label: 'Completed' }].map((f) => (
          <button key={f.value} className={`filter-tab ${filter === f.value ? 'filter-tab-active' : ''}`} onClick={() => onFilterChange(f.value)}>
            {f.label}<span className="filter-count">{counts[f.value]}</span>
          </button>
        ))}
      </div>
      {loading && (
        <div className="loading-state">
          {[1,2,3].map((i) => <div key={i} className="skeleton-card"><div className="skeleton skeleton-circle" /><div className="skeleton-lines"><div className="skeleton skeleton-line-long" /><div className="skeleton skeleton-line-short" /></div></div>)}
        </div>
      )}
      {!loading && tasks.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">{filter === 'completed' ? '🎉' : filter === 'active' ? '✅' : '📋'}</div>
          <p className="empty-title">{filter === 'completed' ? 'No completed tasks yet' : filter === 'active' ? 'All tasks done!' : 'No tasks yet'}</p>
          {filter === 'all' && <p className="empty-subtitle">Create your first task using the form above.</p>}
        </div>
      )}
      {!loading && tasks.length > 0 && (
        <ul className="task-list">
          {tasks.map((task) => <li key={task.id}><TaskItem task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} /></li>)}
        </ul>
      )}
      {tasks.length > 0 && <div className="list-footer">{counts.active} task{counts.active !== 1 ? 's' : ''} remaining</div>}
    </div>
  );
};
export default TaskList;
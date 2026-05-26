const PRIORITY_LABEL = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

const CATEGORY_LABEL = {
  work: 'Work',
  personal: 'Personal',
  study: 'Study',
};

function formatDeadline(deadline) {
  if (!deadline) return '—';
  const date = new Date(deadline);
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function TaskItem({ task }) {
  const { title, description, priority, deadline, category } = task;

  return (
    <div className={`card task-card priority-${priority} mb-2`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <h5 className="card-title mb-1">{title}</h5>
          <span className="badge text-bg-secondary">{CATEGORY_LABEL[category] ?? category}</span>
        </div>
        <p className="card-text text-muted mb-2">{description}</p>
        <div className="d-flex gap-3 small">
          <span>
            <i className="bi bi-flag me-1"></i>
            {PRIORITY_LABEL[priority] ?? priority}
          </span>
          <span>
            <i className="bi bi-calendar me-1"></i>
            Due {formatDeadline(deadline)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;

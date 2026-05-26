import { useState } from 'react';
import { addTask } from '../../../services/tasks-service';

function TaskForm({ reloadTasks }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('low');
  const [deadline, setDeadline] = useState('');
  const [category, setCategory] = useState('work');
  const [submitting, setSubmitting] = useState(false);

  const isFormValid = title.trim() !== '' && description.trim() !== '' && deadline !== '';

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await addTask({ title, description, priority, deadline, category });
      setTitle('');
      setDescription('');
      setPriority('low');
      setDeadline('');
      setCategory('work');
      await reloadTasks();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title mb-3">New task</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input
              id="title"
              type="text"
              className="form-control"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              id="description"
              className="form-control"
              rows="2"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="priority" className="form-label">Priority</label>
              <select
                id="priority"
                className="form-select"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="deadline" className="form-label">Deadline</label>
              <input
                id="deadline"
                type="date"
                className="form-control"
                value={deadline}
                onChange={(event) => setDeadline(event.target.value)}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="category" className="form-label">Category</label>
              <select
                id="category"
                className="form-select"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="study">Study</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isFormValid || submitting}
          >
            {submitting ? 'Adding...' : 'Add task'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;

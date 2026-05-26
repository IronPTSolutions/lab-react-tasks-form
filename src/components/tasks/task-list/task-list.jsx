import TaskItem from '../task-item/task-item';

function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return <p className="text-muted text-center my-4">No tasks yet. Add your first one above!</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TaskList;

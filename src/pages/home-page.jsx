import { useEffect, useState } from 'react';
import { getTasks } from '../services/tasks-service';
import { TaskForm, TaskList } from '../components/tasks';

function HomePage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    async function fetchTasks() {
      const tasks = await getTasks();
      setTasks(tasks);
    }
    fetchTasks();
  }, []);

  async function reloadTasks() {
    const tasks = await getTasks();
    setTasks(tasks);
  }

  return (
    <div className="container my-4">
      <TaskForm reloadTasks={reloadTasks} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default HomePage;

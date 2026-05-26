// Simulated in-memory "database" of tasks.
// In a real app this would talk to a backend over HTTP (axios, fetch...).
// For this lab we just simulate network latency with setTimeout.

const tasks = [
  {
    id: 1,
    title: 'Repasar useState y useEffect',
    description: 'Volver a leer la documentacion oficial y hacer un resumen propio.',
    priority: 'high',
    deadline: '2026-05-28',
    category: 'study',
    createdAt: '2026-05-23T10:00:00.000Z',
  },
  {
    id: 2,
    title: 'Comprar comida para la semana',
    description: 'Pasta, arroz, tomates, fruta y algo de proteina.',
    priority: 'medium',
    deadline: '2026-05-27',
    category: 'personal',
    createdAt: '2026-05-24T18:30:00.000Z',
  },
  {
    id: 3,
    title: 'Enviar el reporte semanal',
    description: 'Resumir lo que se ha hecho y enviarlo al manager antes del viernes.',
    priority: 'low',
    deadline: '2026-05-29',
    category: 'work',
    createdAt: '2026-05-25T09:15:00.000Z',
  },
];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getTasks() {
  await delay(400);
  return [...tasks];
}

export async function addTask(task) {
  await delay(600);
  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
    ...task,
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  return newTask;
}

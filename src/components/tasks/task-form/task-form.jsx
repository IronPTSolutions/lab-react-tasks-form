// TODO: tu trabajo empieza aqui.
//
// Necesitaras:
//   - useState para cada campo del formulario (title, description, priority, deadline, category).
//   - Inputs controlados: cada input/select tiene `value={...}` y `onChange={...}`.
//   - Una funcion handleSubmit que:
//       1. llame a event.preventDefault()
//       2. llame a addTask(...) desde '../../../services/tasks-service'
//       3. limpie los campos del formulario
//       4. llame a la prop `reloadTasks` para refrescar la lista del padre
//
// Lee el README para mas detalle. Borra este placeholder cuando empieces.

function TaskForm() {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">New task</h5>
        <p className="text-muted">
          Maqueta aqui el formulario para crear una nueva tarea.
        </p>
      </div>
    </div>
  );
}

export default TaskForm;

import React, { useState } from "react";
import { addTask } from "../../../services/tasks-service";

function TaskForm({ reloadTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [deadline, setDeadline] = useState("");
  const [category, setCategory] = useState("work");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newTask = {
      title,
      description,
      priority,
      deadline,
      category,
    };

    try {
      await addTask(newTask);
      setTitle("");
      setDescription("");
      setPriority("low");
      setDeadline("");
      setCategory("work");
      reloadTasks();
    } catch (error) {
      console.error("Error al añadir la tarea:", error);
    }
  };

  return (
    <div className="card p-4 mb-4 shadow-sm">
      <h4 className="mb-3">Nueva Tarea</h4>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Título</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Descripción</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="2"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Prioridad</label>
          <select
            className="form-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Baja (Low)</option>
            <option value="medium">Media (Medium)</option>
            <option value="high">Alta (High)</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Fecha límite</label>
          <input
            type="date"
            className="form-control"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Categoría</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="work">Trabajo (Work)</option>
            <option value="personal">Personal</option>
            <option value="study">Estudio (Study)</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Crear Tarea
        </button>
      </form>
    </div>
  );
}

export default TaskForm;

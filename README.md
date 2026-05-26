# LAB | React Tasks Form

En este laboratorio vas a practicar **formularios controlados** en React. La aplicacion ya tiene el listado de tareas funcionando: lee las tareas desde un servicio asincrono, las pinta y se "recarga" cuando se le pide. Tu trabajo es **construir el formulario** que aparece arriba del listado para que el usuario pueda crear nuevas tareas.

Vas a practicar:

- **Inputs controlados**: mapear `value` y `onChange` a un `useState`.
- **Submit handler**: usar `event.preventDefault()` y llamar a un servicio asincrono.
- **Comunicacion hijo → padre**: recibir una funcion como prop (`reloadTasks`) y llamarla cuando proceda.

---

## Como arrancar

```bash
npm install
npm run dev
```

Abre el navegador en la URL que indique Vite (normalmente `http://localhost:5173`).

Deberias ver una pagina con:

- Una barra superior **Iron Tasks**.
- Una **card vacia** donde aun no hay formulario (es lo que vas a construir).
- Un **listado con 3 tareas** ya creadas.

---

## Estructura del proyecto

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── pages/
│   └── home-page.jsx           ← orquesta el estado y le pasa reloadTasks al form
├── components/
│   ├── ui/
│   │   └── navbar/             ← navbar simple
│   └── tasks/
│       ├── task-form/          ← VACIO, lo construyes tu
│       ├── task-list/          ← ya hecho
│       └── task-item/          ← ya hecho
└── services/
    └── tasks-service.js        ← getTasks y addTask (asincronos)
```

### El servicio

`src/services/tasks-service.js` ya esta hecho. Expone dos funciones **asincronas** que simulan una API real con un pequeño retardo:

```js
import { getTasks, addTask } from './services/tasks-service';

// Devuelve un array de tasks
const tasks = await getTasks();

// Crea una task y devuelve la task creada
const newTask = await addTask({
  title: 'Estudiar',
  description: 'Repasar useEffect',
  priority: 'high',         // 'low' | 'medium' | 'high'
  deadline: '2026-06-01',   // string ISO yyyy-mm-dd
  category: 'study',        // 'work' | 'personal' | 'study'
});
```

> :warning: Las dos funciones son `async`. Tendras que usar `await` (o `.then`).

### La pagina

Mira `src/pages/home-page.jsx`. Es donde vive el **estado** de la lista de tareas. Es tambien quien le pasa al `TaskForm` la prop `reloadTasks`:

```jsx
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
```

Lee esto despacio. Entiende **quien tiene el estado**, **quien lo cambia** y **quien se entera de los cambios** antes de seguir.

---

## Iteraciones

### Iteracion 1 — Maqueta el formulario

Abre `src/components/tasks/task-form/task-form.jsx`. Borra el placeholder y crea el JSX del formulario.

Debe tener un **input o select** por cada campo de una tarea:

| Campo         | Tipo de input           | Notas                                            |
|---------------|-------------------------|--------------------------------------------------|
| `title`       | `<input type="text">`   | El titulo de la tarea                            |
| `description` | `<textarea>`            | Descripcion mas larga                            |
| `priority`    | `<select>`              | Opciones: `low`, `medium`, `high`                |
| `deadline`    | `<input type="date">`   | Fecha limite                                     |
| `category`    | `<select>`              | Opciones: `work`, `personal`, `study`            |

Acaba con un `<button type="submit">Add task</button>`. Envuelve todo en un `<form>`.

> :bulb: Usa clases de Bootstrap (`form-control`, `form-select`, `mb-3`, `btn btn-primary`...) para que se vea decente sin escribir CSS.

En este punto el formulario **se ve** pero no hace nada. Esta bien — lo arreglamos en la siguiente iteracion.

---

### Iteracion 2 — Controla los inputs con `useState`

Cada input necesita un estado que represente su valor. Declara cinco estados:

```jsx
const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [priority, setPriority] = useState('low');
const [deadline, setDeadline] = useState('');
const [category, setCategory] = useState('work');
```

Y luego en cada input/select, conecta dos cosas:

- **`value`** apunta al estado.
- **`onChange`** llama al setter con `event.target.value`.

Ejemplo con el titulo:

```jsx
<input
  type="text"
  className="form-control"
  value={title}
  onChange={(event) => setTitle(event.target.value)}
/>
```

> :bulb: **Tip para debug:** mientras desarrollas, añade `<pre>{JSON.stringify({ title, description, priority, deadline, category }, null, 2)}</pre>` arriba del formulario. Veras en tiempo real como cambia el estado al escribir. Quitalo cuando termines.

Si has hecho esto bien, ahora puedes escribir en los campos y el navegador "deja" que cambien (eso significa que React esta controlando los valores).

---

### Iteracion 3 — Maneja el submit

Crea una funcion `handleSubmit` y asociala al evento `onSubmit` del `<form>`:

```jsx
async function handleSubmit(event) {
  event.preventDefault();
  // TODO: llamar a addTask con los datos del formulario
  // TODO: limpiar los inputs
  // TODO: refrescar el listado
}
```

```jsx
<form onSubmit={handleSubmit}>
  ...
</form>
```

Implementa los tres TODO:

1. **Llamar al servicio.** `addTask` es asincrono, asi que necesitas `await`:

   ```jsx
   await addTask({ title, description, priority, deadline, category });
   ```

2. **Limpiar los inputs.** Vuelve cada estado a su valor inicial llamando a los setters.

3. **Refrescar el listado.** Llama a `reloadTasks()`, que viene como prop desde el padre.

> :warning: ¿Por que necesitamos `reloadTasks`? Porque el padre (`HomePage`) es quien tiene el array de tareas en su `useState`. El formulario, despues de crear una tarea, le dice al padre "oye, recarga tu lista". Es comunicacion hijo → padre via callback.

Cuando termines, prueba a crear una tarea desde el formulario. Debe aparecer en la lista de abajo sin recargar la pagina.

---

### Iteracion 4 — Recibe `reloadTasks` por props

Si no lo has hecho aun, asegurate de que el componente recibe la prop:

```jsx
function TaskForm({ reloadTasks }) {
  // ...
}
```

---

## Bonus

### Bonus 1 — Deshabilita el boton hasta que el formulario este completo

El boton de submit deberia estar **deshabilitado** mientras alguno de los campos siga vacio. Asi evitamos enviar tareas con datos incompletos.

**Pista:** calcula un booleano `isFormValid` a partir de los estados, y usalo en el atributo `disabled` del boton:

```jsx
const isFormValid = title.trim() !== '' && description.trim() !== '' && deadline !== '';

<button type="submit" className="btn btn-primary" disabled={!isFormValid}>
  Add task
</button>
```

¿Por que `priority` y `category` no estan en la condicion? Porque les hemos puesto un valor por defecto al inicializar su `useState`, asi que **siempre tienen valor**. Si los inicializaras como `''`, tambien tendrias que validarlos.

> :bulb: `disabled` acepta un booleano. Cuando es `true`, el navegador ignora los clicks y aplica el estilo "atenuado" automaticamente.

### Bonus 2 — Mostrar feedback mientras se envia

`addTask` tarda un poco (simula latencia de red). Mientras tanto, el usuario no sabe que esta pasando. Añade un estado `submitting` que valga `true` durante la llamada:

```jsx
const [submitting, setSubmitting] = useState(false);

async function handleSubmit(event) {
  event.preventDefault();
  setSubmitting(true);
  try {
    await addTask({ title, description, priority, deadline, category });
    // ... limpiar y recargar
  } finally {
    setSubmitting(false);
  }
}
```

Y en el boton:

```jsx
<button type="submit" className="btn btn-primary" disabled={!isFormValid || submitting}>
  {submitting ? 'Adding...' : 'Add task'}
</button>
```

### Bonus 3 — Refactor con un solo estado

En lugar de cinco `useState`, prueba a usar **un solo estado** con forma de objeto:

```jsx
const [formData, setFormData] = useState({
  title: '',
  description: '',
  priority: 'low',
  deadline: '',
  category: 'work',
});
```

Y un solo `handleChange` que use el atributo `name` del input para saber que campo actualizar:

```jsx
function handleChange(event) {
  const { name, value } = event.target;
  setFormData((prev) => ({ ...prev, [name]: value }));
}
```

```jsx
<input type="text" name="title" value={formData.title} onChange={handleChange} />
```

Es el patron mas escalable cuando un formulario crece. Practicalo aqui antes de necesitarlo en proyectos mas grandes.

---

## Recursos

- [React — useState](https://react.dev/reference/react/useState)
- [React — Controlled inputs](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)
- [React — Reacting to input with state](https://react.dev/learn/reacting-to-input-with-state)
- [Bootstrap — Forms](https://getbootstrap.com/docs/5.3/forms/overview/)

Happy coding! :heart:

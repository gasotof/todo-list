import { useState, useEffect } from "react";

export const ListaDeTareas = () => {
  const [tareas, setTareas] = useState([]);
  const [textoDeEntrada, setTextoDeEntrada] = useState("");

  useEffect(() => {
    fetch("https://playground.4geeks.com/todo/users/gustavo")
      .then(response => response.json())
      .then(data => setTareas(data.todos ?? []))
      .catch(error => console.log("Error al cargar tareas:", error));
  }, []);

  const agregarTarea = () => {
    if (textoDeEntrada.trim() === "") return;

    const nuevaTarea = { label: textoDeEntrada, done: false };

    fetch("https://playground.4geeks.com/todo/todos/gustavo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevaTarea)
    })
      .then(response => {
      if (!response.ok) throw new Error("Error al guardar");
      return response.json();
    })
    .then(data => {
      setTareas([...tareas, data]);
      setTextoDeEntrada("");
    })
    .catch(error => {
      console.log("Error al guardar tarea:", error);
      alert("No se pudo guardar la tarea");
    });
  };

  const borrarTarea = (id) => {
  fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
    method: "DELETE"
  })
    .then(response => {
      if (!response.ok) throw new Error("Error al borrar");
      setTareas(tareas.filter(tarea => tarea.id !== id));
    })
    .catch(error => {
      console.log("Error al borrar tarea:", error);
      alert("No se pudo borrar la tarea");
    });
};

  return (
    <div className="todo-app">
      <h1>To Do List</h1>

      <div className="input-row">
        <input
          className="todo-input"
          value={textoDeEntrada}
          onChange={(evento) => setTextoDeEntrada(evento.target.value)}
          placeholder="Escribe una tarea"
        />
        <button className="add-button" onClick={agregarTarea}>
          Agregar tarea
        </button>
      </div>

      <ul>
        {tareas.map((tarea, posicion) => (
          <li key={tarea.id} className="todo-item">
            <span
              className="task-label"
              onClick={() => cambiarEstadoDeTarea(posicion)}
              style={{
                textDecoration: tarea.done ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {tarea.label}
            </span>
            <button
              className="delete-button"
              onClick={() => borrarTarea(tarea.id)}
              aria-label="Eliminar tarea"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
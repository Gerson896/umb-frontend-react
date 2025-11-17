// src/App.js
import React, { useEffect, useState } from "react";

const API_URL = "https://umb-web-taller-v16w.onrender.com"; // <--- reemplaza

function App() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState("");

  async function fetchTareas() {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTareas(data || []);
  }

  useEffect(() => {
    fetchTareas();
  }, []);

  async function handleCrear(e) {
    e.preventDefault();
    if (!titulo.trim()) return;
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo })
    });
    const nueva = await res.json();
    setTitulo("");
    setTareas(prev => [nueva, ...prev]);
  }

  async function toggleCompletada(t) {
    const res = await fetch(API_URL, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: t.id, completada: !t.completada })
    });
    const actualizado = await res.json();
    setTareas(prev => prev.map(x => x.id === actualizado.id ? actualizado : x));
  }

  async function borrar(id) {
    await fetch(API_URL + `?id=${id}`, {
      method: "DELETE"
    });
    setTareas(prev => prev.filter(t => t.id !== id));
  }

  return (
    <div className="container">
      <h1>Lista de Tareas</h1>
      <form onSubmit={handleCrear}>
        <input value={titulo} onChange={e => setTitulo(e.target.value)} placeholder="Nueva tarea..." />
        <button>Agregar</button>
      </form>

      <ul>
        {tareas.map(t => (
          <li key={t.id}>
            <input type="checkbox" checked={t.completada} onChange={() => toggleCompletada(t)} />
            <span style={{textDecoration: t.completada ? 'line-through' : 'none'}}>{t.titulo}</span>
            <button onClick={() => borrar(t.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

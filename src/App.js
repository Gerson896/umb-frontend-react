import React, { useCallback, useEffect, useState } from "react";
import * as api from "./api";
import "./App.css";

const FILTROS = {
  Todas: () => true,
  Pendientes: (t) => !t.completada,
  Completadas: (t) => t.completada,
};

function App() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [filtro, setFiltro] = useState("Todas");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    setCargando(true);
    setError("");
    try {
      setTareas(await api.listarTareas());
    } catch {
      setError("No pudimos cargar las tareas.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  // Ejecuta un cambio y avisa si la API lo rechaza.
  async function intentar(accion, mensaje) {
    setError("");
    try {
      await accion();
    } catch {
      setError(mensaje);
    }
  }

  function agregar(e) {
    e.preventDefault();
    const limpio = titulo.trim();
    if (!limpio) return;
    intentar(async () => {
      const nueva = await api.crearTarea(limpio);
      setTareas((prev) => [nueva, ...prev]);
      setTitulo("");
    }, "No pudimos guardar la tarea.");
  }

  function alternar(tarea) {
    intentar(async () => {
      const nueva = await api.actualizarTarea(tarea.id, {
        completada: !tarea.completada,
      });
      setTareas((prev) => prev.map((t) => (t.id === nueva.id ? nueva : t)));
    }, "No pudimos actualizar la tarea.");
  }

  function borrar(id) {
    intentar(async () => {
      await api.eliminarTarea(id);
      setTareas((prev) => prev.filter((t) => t.id !== id));
    }, "No pudimos eliminar la tarea.");
  }

  const visibles = tareas.filter(FILTROS[filtro]);
  const pendientes = tareas.filter(FILTROS.Pendientes).length;

  return (
    <main className="app">
      <header>
        <h1>Lista de tareas</h1>
        <p>{pendientes === 1 ? "1 pendiente" : `${pendientes} pendientes`}</p>
      </header>

      <form className="nueva" onSubmit={agregar}>
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Nueva tarea..."
          aria-label="Nueva tarea"
          maxLength={200}
        />
        <button disabled={!titulo.trim()}>Agregar</button>
      </form>

      <div className="filtros" role="group" aria-label="Filtrar tareas">
        {Object.keys(FILTROS).map((nombre) => (
          <button
            key={nombre}
            aria-pressed={filtro === nombre}
            onClick={() => setFiltro(nombre)}
          >
            {nombre}
          </button>
        ))}
      </div>

      {error && (
        <div className="error" role="alert">
          <span>{error}</span>
          <button onClick={cargar}>Reintentar</button>
        </div>
      )}

      {cargando ? (
        <p className="vacio">Cargando tareas...</p>
      ) : (
        <>
          <ul>
            {visibles.map((t) => (
              <li key={t.id} className={t.completada ? "hecha" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={t.completada}
                    onChange={() => alternar(t)}
                  />
                  <span>{t.titulo}</span>
                </label>
                <button
                  onClick={() => borrar(t.id)}
                  aria-label={`Eliminar ${t.titulo}`}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
          {!visibles.length && !error && (
            <p className="vacio">No hay tareas en esta lista.</p>
          )}
        </>
      )}
    </main>
  );
}

export default App;

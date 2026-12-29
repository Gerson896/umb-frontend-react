// Única puerta de salida hacia la API de tareas.
const API_URL =
  process.env.REACT_APP_API_URL || "https://umb-web-taller-v16w.onrender.com";

async function pedir(ruta = "", opciones = {}) {
  const res = await fetch(API_URL + ruta, {
    ...opciones,
    headers: opciones.body ? { "Content-Type": "application/json" } : undefined,
  });
  const datos = await res.json().catch(() => null);
  if (!res.ok) throw new Error(datos?.error || `Error ${res.status}`);
  return datos;
}

export const listarTareas = () => pedir();

export const crearTarea = (titulo) =>
  pedir("", { method: "POST", body: JSON.stringify({ titulo }) });

export const actualizarTarea = (id, cambios) =>
  pedir("", { method: "PATCH", body: JSON.stringify({ id, ...cambios }) });

export const eliminarTarea = (id) => pedir(`?id=${id}`, { method: "DELETE" });

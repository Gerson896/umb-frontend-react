import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import * as api from "./api";

jest.mock("./api");

const TAREAS = [
  { id: 2, titulo: "Estudiar React", completada: false },
  { id: 1, titulo: "Entregar taller", completada: true },
];

beforeEach(() => {
  jest.resetAllMocks();
  api.listarTareas.mockResolvedValue(TAREAS);
});

test("muestra las tareas y cuenta las pendientes", async () => {
  render(<App />);
  expect(await screen.findByText("Estudiar React")).toBeInTheDocument();
  expect(screen.getByText("1 pendiente")).toBeInTheDocument();
});

test("agrega una tarea sin espacios sobrantes", async () => {
  api.crearTarea.mockResolvedValue({ id: 3, titulo: "Repasar", completada: false });
  render(<App />);
  await screen.findByText("Estudiar React");
  userEvent.type(screen.getByLabelText("Nueva tarea"), "  Repasar ");
  userEvent.click(screen.getByText("Agregar"));
  expect(await screen.findByText("Repasar")).toBeInTheDocument();
  expect(api.crearTarea).toHaveBeenCalledWith("Repasar");
});

test("completa y elimina una tarea", async () => {
  api.actualizarTarea.mockResolvedValue({ ...TAREAS[0], completada: true });
  api.eliminarTarea.mockResolvedValue({ ok: true });
  render(<App />);
  userEvent.click(await screen.findByLabelText("Estudiar React"));
  expect(await screen.findByText("0 pendientes")).toBeInTheDocument();
  userEvent.click(screen.getByLabelText("Eliminar Estudiar React"));
  await screen.findByText("0 pendientes");
  expect(api.eliminarTarea).toHaveBeenCalledWith(2);
});

test("filtra las completadas", async () => {
  render(<App />);
  await screen.findByText("Estudiar React");
  userEvent.click(screen.getByText("Completadas"));
  expect(screen.queryByText("Estudiar React")).not.toBeInTheDocument();
  expect(screen.getByText("Entregar taller")).toBeInTheDocument();
});

test("avisa si la API falla y permite reintentar", async () => {
  api.listarTareas.mockRejectedValueOnce(new Error("500"));
  render(<App />);
  expect(await screen.findByRole("alert")).toHaveTextContent("No pudimos cargar las tareas.");
  userEvent.click(screen.getByText("Reintentar"));
  expect(await screen.findByText("Estudiar React")).toBeInTheDocument();
});

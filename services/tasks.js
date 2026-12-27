import { http } from "./http";

export async function getTasks() {
  const { data } = await http.get("/kanban");
  return Array.isArray(data.tasks) ? data.tasks : [];
}

export async function getTaskById(id) {
  const { data } = await http.get(
    `/kanban/${encodeURIComponent(id)}`
  );
  return data.task;
}

export async function createTask(task) {
  const { data } = await http.post("/kanban", task);
  return data.tasks;
}

export async function updateTask(id, task) {
  const { data } = await http.put(
    `/kanban/${encodeURIComponent(id)}`,
    task
  );
  return data.tasks;
}

export async function deleteTask(id) {
  const { data } = await http.delete(
    `/kanban/${encodeURIComponent(id)}`
  );
  return data.tasks;
}

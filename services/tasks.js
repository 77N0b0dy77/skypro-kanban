
import { http } from "./http";

function serializeTask(task) {
  return JSON.stringify(task);
}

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
  const { data } = await http.post(
    "/kanban",
    serializeTask(task),
    {
      headers: {
        "Content-Type": "text/plain",
      },
    }
  );

  return data.tasks;
}

export async function updateTask(id, task) {
  const { data } = await http.put(
    `/kanban/${encodeURIComponent(id)}`,
    serializeTask(task),
    {
      headers: {
        "Content-Type": "text/plain",
      },
    }
  );

  return data.tasks;
}

export async function deleteTask(id) {
  const { data } = await http.delete(
    `/kanban/${encodeURIComponent(id)}`
  );
  return data.tasks;
}

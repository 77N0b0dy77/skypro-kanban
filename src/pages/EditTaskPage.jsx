import { Navigate, useParams } from "react-router-dom";
import TaskFormPage from "./TaskFormPage";
import { useTasks } from "../context/TasksContext";

export default function EditTaskPage() {
  const { id } = useParams();
  const { tasks, updateTask } = useTasks();
  const task = tasks.find((item) => String(item.id) === id);
  if (!task) return <Navigate to="/404" replace />;
  return <TaskFormPage title="Редактирование задачи" taskId={id} initialTask={task}
    onSave={(changes) => updateTask(id, changes)} />;
}

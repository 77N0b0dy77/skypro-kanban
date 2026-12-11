import { Navigate, useParams } from "react-router-dom";
import TaskFormPage from "./TaskFormPage";
import { useTasks } from "../context/TasksContext";

export default function EditTaskPage() {
  const { id } = useParams();
  const { tasks, updateTask, isLoading, error } = useTasks();
  const task = tasks.find((item) => String(item._id || item.id) === id);

  if (isLoading) return <p role="status">Загрузка задачи...</p>;
  if (!task) return error ? <p role="alert">{error}</p> : <Navigate to="/404" replace />;

  return (
    <TaskFormPage title="Редактирование задачи" taskId={id}
      initialTask={task} onSave={(changes) => updateTask(id, changes)} />
  );
}

import TaskFormPage from "./TaskFormPage";
import { useTasks } from "../context/TasksContext";

export default function NewTaskPage() {
  const { addTask } = useTasks();
  return <TaskFormPage title="Создание задачи" onSave={addTask} />;
}

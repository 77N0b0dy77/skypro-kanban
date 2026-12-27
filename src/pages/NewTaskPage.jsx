import TaskFormPage from "./TaskFormPage";
import { useTasks } from "../context/TaskContext";

export default function NewTaskPage() {
  const { addTask } = useTasks();
  return <TaskFormPage title="Создание задачи" onSave={addTask} />;
}

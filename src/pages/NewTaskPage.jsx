
import TaskFormPage from "./TaskFormPage";
import { useTasks } from "../context/TaskContext";

export default function NewTaskPage() {
  const { createTask } = useTasks();

  return (
    <TaskFormPage
      onSave={createTask}
      title="Создание задачи"
    />
  );
}

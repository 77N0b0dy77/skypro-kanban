import { createContext, useContext, useEffect, useMemo, useState } from "react";
import initialCards from "../../data";

const TasksContext = createContext(null);
const STORAGE_KEY = "skypro-kanban-tasks";

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialCards;
    } catch {
      return initialCards;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    const newTask = { ...task, id: Date.now(), status: task.status || "Без статуса" };
    setTasks((current) => [...current, newTask]);
    return newTask;
  };

  const updateTask = (id, changes) => {
    setTasks((current) => current.map((task) =>
      String(task.id) === String(id) ? { ...task, ...changes } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => String(task.id) !== String(id)));
  };

  const value = useMemo(
    () => ({ tasks, addTask, updateTask, deleteTask }),
    [tasks]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) throw new Error("useTasks должен использоваться внутри TasksProvider");
  return context;
}

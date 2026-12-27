import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext";
import * as tasksApi from "../../services/tasks";
import { getApiError } from "../../services/http";

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const { isAuth, isAuthReady, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const refreshTasks = async () => {
    setIsLoading(true);
    setError("");
    try {
      const serverTasks = await tasksApi.getTasks();
      setTasks(serverTasks);
      return serverTasks;
    } catch (requestError) {
      const message = getApiError(requestError);
      setError(message);
      if (requestError?.response?.status === 401) logout();
      throw requestError;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    if (!isAuthReady) return undefined;
    if (!isAuth) {
      setTasks([]);
      setError("");
      setIsLoading(false);
      return undefined;
    }

    setIsLoading(true);
    setError("");
    tasksApi.getTasks()
      .then((serverTasks) => { if (active) setTasks(serverTasks); })
      .catch((requestError) => {
        if (!active) return;
        setError(getApiError(requestError));
        if (requestError?.response?.status === 401) logout();
      })
      .finally(() => { if (active) setIsLoading(false); });

    return () => { active = false; };
  }, [isAuth, isAuthReady, logout]);

  const addTask = async (task) => {
    try {
      const updatedTasks = await tasksApi.createTask(task);
      setTasks(updatedTasks);
      setError("");
      return updatedTasks;
    } catch (requestError) {
      setError(getApiError(requestError));
      throw requestError;
    }
  };

  const updateTask = async (id, changes) => {
    try {
      const updatedTasks = await tasksApi.updateTask(id, changes);
      setTasks(updatedTasks);
      setError("");
      return updatedTasks;
    } catch (requestError) {
      setError(getApiError(requestError));
      throw requestError;
    }
  };

  const deleteTask = async (id) => {
    try {
      const updatedTasks = await tasksApi.deleteTask(id);
      setTasks(updatedTasks);
      setError("");
      return updatedTasks;
    } catch (requestError) {
      setError(getApiError(requestError));
      throw requestError;
    }
  };

  const value = useMemo(
    () => ({ tasks, isLoading, error, refreshTasks, addTask, updateTask, deleteTask }),
    [tasks, isLoading, error]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) throw new Error("useTasks должен использоваться внутри TasksProvider");
  return context;
}

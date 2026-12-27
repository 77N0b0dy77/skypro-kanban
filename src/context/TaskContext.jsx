
/* eslint-disable react/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import {
  getTasks,
  createTask as createTaskApi,
  updateTask as updateTaskApi,
  deleteTask as deleteTaskApi,
} from "../../services/tasks";

import { useAuth } from "./AuthContext";

export const TaskContext = createContext(null);

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks должен использоваться внутри TaskProvider");
  }

  return context;
}

export function TaskProvider({ children }) {
  const { user } = useAuth();

  const [tasksState, setTasksState] = useState({
    user: null,
    data: [],
  });

  const [loadedUser, setLoadedUser] = useState(null);
  const [loadingAction, setLoadingAction] = useState(false);
  const [errorState, setErrorState] = useState(null);

  const tasks =
    user && tasksState.user === user ? tasksState.data : [];

  const error =
    user && errorState?.user === user
      ? errorState.message
      : null;

  const isLoading =
    (Boolean(user) && loadedUser !== user) || loadingAction;

  useEffect(() => {
    if (!user) return;

    let isMounted = true;

    getTasks()
      .then((data) => {
        if (isMounted) {
          setTasksState({ user, data });
        }
      })
      .catch((err) => {
        if (isMounted) {
          setErrorState({
            user,
            message: err.message || "Не удалось загрузить задачи",
          });
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoadedUser(user);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [user]);

  const refreshTasks = useCallback(async () => {
    if (!user) return [];

    setLoadingAction(true);
    setErrorState(null);

    try {
      const data = await getTasks();
      setTasksState({ user, data });
      setLoadedUser(user);
      return data;
    } catch (err) {
      setErrorState({
        user,
        message: err.message || "Не удалось загрузить задачи",
      });
      setLoadedUser(user);
      throw err;
    } finally {
      setLoadingAction(false);
    }
  }, [user]);

  const createTask = async (taskData) => {
    setLoadingAction(true);
    setErrorState(null);

    try {
      const data = await createTaskApi(taskData);
      setTasksState({ user, data });
      return data;
    } catch (err) {
      setErrorState({
        user,
        message: err.message || "Не удалось создать задачу",
      });
      throw err;
    } finally {
      setLoadingAction(false);
    }
  };

  const updateTask = async (id, taskData) => {
    setLoadingAction(true);
    setErrorState(null);

    try {
      const data = await updateTaskApi(id, taskData);
      setTasksState({ user, data });
      return data;
    } catch (err) {
      setErrorState({
        user,
        message: err.message || "Не удалось обновить задачу",
      });
      throw err;
    } finally {
      setLoadingAction(false);
    }
  };

  const deleteTask = async (id) => {
    setLoadingAction(true);
    setErrorState(null);

    try {
      const data = await deleteTaskApi(id);
      setTasksState({ user, data });
      return data;
    } catch (err) {
      setErrorState({
        user,
        message: err.message || "Не удалось удалить задачу",
      });
      throw err;
    } finally {
      setLoadingAction(false);
    }
  };

  const value = {
    tasks,
    isLoading,
    error,
    createTask,
    addTask: createTask,
    updateTask,
    deleteTask,
    refreshTasks,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

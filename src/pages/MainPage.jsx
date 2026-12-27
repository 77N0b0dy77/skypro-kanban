
import { useState } from "react";
import Column from "../components/Column/Column";
import PageLayout from "../components/PageLayout";
import { useTasks } from "../context/TaskContext";
import {
  MainRoot,
  MainContainer,
  MainContent,
  Loading,
  EmptyState,
} from "../components/Main/Main.styled";
import { getApiError } from "../../services/http";

const columns = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];

export default function MainPage() {
  const {
    tasks,
    isLoading,
    error,
    refreshTasks,
    updateTask,
  } = useTasks();

  const [moveError, setMoveError] = useState("");
  const [movingId, setMovingId] = useState(null);

  const handleMoveTask = async (id, newStatus) => {
    const task = tasks.find(
      (item) => String(item._id || item.id) === String(id)
    );

    if (!task || task.status === newStatus || movingId) return;

    setMoveError("");
    setMovingId(id);

    try {
      await updateTask(id, {
        ...task,
        status: newStatus,
      });
    } catch (err) {
      setMoveError(getApiError(err));
    } finally {
      setMovingId(null);
    }
  };

  return (
    <PageLayout>
      <MainRoot>
        <MainContainer>
          {isLoading ? (
            <Loading role="status" aria-label="Загрузка задач">
              <div className="loader" />
              <p>Загружаем ваши задачи...</p>
            </Loading>
          ) : error ? (
            <Loading role="alert">
              <div>
                <p>{error}</p>
                <button
                  type="button"
                  onClick={() => refreshTasks().catch(() => {})}
                >
                  Повторить
                </button>
              </div>
            </Loading>
          ) : (
            <>
              {moveError && (
                <p role="alert" style={{ color: "red" }}>
                  {moveError}
                </p>
              )}

              {tasks.length === 0 ? (
                <EmptyState>Новых задач нет</EmptyState>
              ) : (
                <MainContent>
                  {columns.map((title) => (
                    <Column
                      key={title}
                      title={title}
                      cards={tasks.filter(
                        (task) => task.status === title
                      )}
                      onMoveTask={handleMoveTask}
                    />
                  ))}
                </MainContent>
              )}

              {movingId && (
                <p role="status">Перемещаем задачу...</p>
              )}
            </>
          )}
        </MainContainer>
      </MainRoot>
    </PageLayout>
  );
}

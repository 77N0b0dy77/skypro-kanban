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

const columns = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];

export default function MainPage() {
  const { tasks, isLoading, error, refreshTasks } = useTasks();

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
          ) : tasks.length === 0 ? (
            <EmptyState>Новых задач нет</EmptyState>
          ) : (
            <MainContent>
              {columns.map((title) => (
                <Column
                  key={title}
                  title={title}
                  cards={tasks.filter((task) => task.status === title)}
                />
              ))}
            </MainContent>
          )}
        </MainContainer>
      </MainRoot>
    </PageLayout>
  );
}
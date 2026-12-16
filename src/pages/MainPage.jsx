import Column from "../components/Column/Column";
import PageLayout from "../components/PageLayout";
import { useTasks } from "../context/TasksContext";
import { MainRoot, MainContainer, MainContent, Loading } from "../components/Main/Main.styled";

const columns = ["Без статуса", "Нужно сделать", "В работе", "Тестирование", "Готово"];

export default function MainPage() {
  const { tasks, isLoading, error, refreshTasks } = useTasks();

  return (
    <PageLayout>
      <MainRoot>
        <MainContainer>
          {isLoading ? (
            <Loading role="status">Задачи загружаются...</Loading>
          ) : error ? (
            <Loading role="alert">
              <div>
                <p>{error}</p>
                <button type="button" onClick={() => refreshTasks().catch(() => {})}>Повторить</button>
              </div>
            </Loading>
          ) : (
            <MainContent>
              {columns.map((title) => (
                <Column key={title} title={title}
                  cards={tasks.filter((task) => task.status === title)} />
              ))}
            </MainContent>
          )}
        </MainContainer>
      </MainRoot>
    </PageLayout>
  );
}
